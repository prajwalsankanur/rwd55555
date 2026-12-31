// Translates the remaining English text (product names, descriptions, brands).
// Uses Google Translate's free, unofficial endpoint, so it needs internet.
(() => {
  const SKIP = "script,style,#lang,#hist,#profileBtn,#size,.sizes,.logo,.done,textarea,.me";
  const cache = load("tr", {}), busy = new Set(), failed = new Set();
  let timer;

  async function fetchBatch(to, texts) {
    try {
      const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${to}&dt=t&q=${encodeURIComponent(texts.join("\n"))}`);
      if (!res.ok) throw 0;
      const out = (await res.json())[0].map(part => part[0]).join("").split("\n");
      if (out.length !== texts.length) throw 0;
      texts.forEach((s, i) => cache[to + "|" + s] = out[i].trim());
      save("tr", cache);
      schedule();
    } catch { texts.forEach(s => failed.add(to + "|" + s)); }
    texts.forEach(s => busy.delete(to + "|" + s));
  }

  function scan() {
    if (lang === "en") return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const need = new Set();
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue.replace(/\s+/g, " ").trim();
      if (!/[a-z]{2}/.test(text) || node.parentElement.closest(SKIP)) continue;
      const key = lang + "|" + text;
      if (key in cache) {
        if (cache[key] !== text) node.nodeValue = cache[key];
      } else if (!busy.has(key) && !failed.has(key)) {
        need.add(text); busy.add(key);
      }
    }
    // send in small batches to avoid too many requests
    let batch = [], size = 0;
    for (const s of need) {
      if (batch.length && size + s.length > 1200) { fetchBatch(lang, batch); batch = []; size = 0; }
      batch.push(s); size += s.length;
    }
    if (batch.length) fetchBatch(lang, batch);
  }

  function schedule() { clearTimeout(timer); timer = setTimeout(scan, 100); }
  new MutationObserver(schedule).observe(document.body, {childList: true, subtree: true, characterData: true});
  $("#lang").addEventListener("change", () => { failed.clear(); schedule(); });
  schedule();
})();
