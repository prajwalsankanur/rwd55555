// Product page and bag page layout
const O = {
en:"Select size|MRP|Inclusive of all taxes|Delivery options|Check|items selected|Remove|Move to wishlist|Qty|Coupons|Apply|Gift package|Donate|Price details|Total MRP|Discount on MRP|Coupon discount|Platform fee|Delivery fee",
kn:"ಗಾತ್ರ ಆಯ್ಕೆಮಾಡಿ|MRP|ಎಲ್ಲಾ ತೆರಿಗೆ ಸೇರಿದೆ|ವಿತರಣಾ ಆಯ್ಕೆಗಳು|ಪರಿಶೀಲಿಸಿ|ವಸ್ತುಗಳು ಆಯ್ಕೆಯಾಗಿವೆ|ತೆಗೆದುಹಾಕಿ|ಇಷ್ಟಪಟ್ಟಿಗೆ ಸರಿಸಿ|ಪ್ರಮಾಣ|ಕೂಪನ್‌ಗಳು|ಅನ್ವಯಿಸಿ|ಉಡುಗೊರೆ ಪ್ಯಾಕ್|ದೇಣಿಗೆ|ಬೆಲೆ ವಿವರ|ಒಟ್ಟು MRP|MRP ರಿಯಾಯಿತಿ|ಕೂಪನ್ ರಿಯಾಯಿತಿ|ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಶುಲ್ಕ|ವಿತರಣಾ ಶುಲ್ಕ",
hi:"साइज़ चुनें|MRP|सभी कर सहित|डिलीवरी विकल्प|जाँचें|आइटम चुने गए|हटाएँ|विशलिस्ट में भेजें|मात्रा|कूपन|लगाएँ|गिफ़्ट पैक|दान|कीमत विवरण|कुल MRP|MRP पर छूट|कूपन छूट|प्लेटफ़ॉर्म शुल्क|डिलीवरी शुल्क",
te:"సైజు ఎంచుకోండి|MRP|అన్ని పన్నులతో కలిపి|డెలివరీ ఎంపికలు|తనిఖీ|వస్తువులు ఎంపికయ్యాయి|తొలగించు|విష్‌లిస్ట్‌కు మార్చు|సంఖ్య|కూపన్లు|వర్తింపజేయి|గిఫ్ట్ ప్యాక్|విరాళం|ధర వివరాలు|మొత్తం MRP|MRP పై తగ్గింపు|కూపన్ తగ్గింపు|ప్లాట్‌ఫామ్ రుసుము|డెలివరీ రుసుము",
ta:"அளவைத் தேர்ந்தெடு|MRP|அனைத்து வரிகளும் உட்பட|டெலிவரி வசதிகள்|சரிபார்|பொருட்கள் தேர்வு|நீக்கு|விருப்பப்பட்டியலுக்கு நகர்த்து|எண்ணிக்கை|கூப்பன்கள்|பயன்படுத்து|பரிசுப் பொதி|நன்கொடை|விலை விவரம்|மொத்த MRP|MRP தள்ளுபடி|கூப்பன் தள்ளுபடி|தளக் கட்டணம்|டெலிவரி கட்டணம்",
ml:"സൈസ് തിരഞ്ഞെടുക്കുക|MRP|എല്ലാ നികുതികളും ഉൾപ്പെടെ|ഡെലിവറി ഓപ്ഷനുകൾ|പരിശോധിക്കുക|ഇനങ്ങൾ തിരഞ്ഞെടുത്തു|നീക്കുക|വിഷ്‌ലിസ്റ്റിലേക്ക് മാറ്റുക|എണ്ണം|കൂപ്പണുകൾ|പ്രയോഗിക്കുക|ഗിഫ്റ്റ് പാക്ക്|സംഭാവന|വില വിവരം|ആകെ MRP|MRP കിഴിവ്|കൂപ്പൺ കിഴിവ്|പ്ലാറ്റ്‌ഫോം ഫീസ്|ഡെലിവറി ഫീസ്",
mr:"साइज निवडा|MRP|सर्व करांसह|डिलिव्हरी पर्याय|तपासा|वस्तू निवडल्या|काढा|विशलिस्टमध्ये हलवा|संख्या|कूपन|लागू करा|गिफ्ट पॅक|देणगी|किंमत तपशील|एकूण MRP|MRP वर सूट|कूपन सूट|प्लॅटफॉर्म शुल्क|डिलिव्हरी शुल्क",
bn:"সাইজ বাছুন|MRP|সব কর সহ|ডেলিভারি বিকল্প|যাচাই|পণ্য নির্বাচিত|সরান|উইশলিস্টে নিন|পরিমাণ|কুপন|প্রয়োগ|গিফট প্যাক|অনুদান|দামের বিবরণ|মোট MRP|MRP-তে ছাড়|কুপন ছাড়|প্ল্যাটফর্ম ফি|ডেলিভারি ফি",
gu:"સાઇઝ પસંદ કરો|MRP|બધા કર સહિત|ડિલિવરી વિકલ્પો|તપાસો|વસ્તુઓ પસંદ થઈ|દૂર કરો|વિશલિસ્ટમાં ખસેડો|સંખ્યા|કૂપન|લાગુ કરો|ગિફ્ટ પેક|દાન|કિંમત વિગત|કુલ MRP|MRP પર છૂટ|કૂપન છૂટ|પ્લેટફોર્મ ફી|ડિલિવરી ફી"
};
const GO = {en:"Go to Bag",kn:"ಚೀಲಕ್ಕೆ ಹೋಗಿ",hi:"बैग में जाएँ",te:"బ్యాగ్‌కు వెళ్లండి",ta:"பைக்குச் செல்",ml:"ബാഗിലേക്ക് പോകുക",mr:"बॅगकडे जा",bn:"ব্যাগে যান",gu:"બેગમાં જાઓ"};
const o = i => O[lang].split("|")[i];
const chosen = {};
const page = () => $("#box").classList.add("page");
const toggleWish = id => { wish = wish.includes(id) ? wish.filter(i => i !== id) : [...wish, id]; save("wish", wish); render(); };

detail = function (p) {
  page();
  const size = chosen[p.id];
  const pin = el("input", {placeholder: t("pin"), maxLength: 6, inputMode: "numeric"});
  const add = () => {
    if (p.sizes.length && !chosen[p.id]) return toast(o(0));
    const k = p.id + "|" + (chosen[p.id] || "");
    bag[k] = (bag[k] || 0) + 1; save("bag", bag); toast("✓ " + t("bag")); render();
  };
  show(el("div", {className: "two"},
    el("div", {className: "shots"}, ...(p.images.length ? p.images : [p.image]).map(s => img(s, p.name))),
    el("div", {className: "info"},
      el("small", {textContent: `${t("home")} / ${t(p.group)} / ${p.brand}`}),
      el("h2", {textContent: p.brand}), el("p", {textContent: p.name}),
      el("p", {textContent: p.rating.toFixed(1) + " ★"}),
      el("p", {className: "big-price"}, el("b", {textContent: rs(p.price) + " "}), el("small", {textContent: o(1)}), el("s", {textContent: rs(p.mrp)}), el("em", {textContent: `(${p.off}%)`})),
      el("p", {className: "green", textContent: o(2)}),
      ...(p.sizes.length ? [el("h4", {textContent: o(0)}), el("div", {className: "sizes"}, ...p.sizes.map(s => btn(s, () => { chosen[p.id] = s; view(); }, s === size ? "on" : "")))] : []),
      el("div", {className: "row"}, bag[p.id + "|" + (size || "")] ? btn(GO[lang] + " →", () => open(bagView), "main wide") : btn("👜 " + t("add"), add, "main wide"), btn((wish.includes(p.id) ? "♥ " : "♡ ") + t("wish"), () => toggleWish(p.id), "wide")),
      el("h4", {textContent: o(3)}), el("div", {className: "row"}, pin, btn(o(4), () => toast(/^\d{6}$/.test(pin.value) ? x("ok") : t("pin")), "link")),
      el("p", {textContent: p.desc}), btn(x("compare"), () => { if (!compare.includes(p)) compare = [...compare, p].slice(-3); render(); }))));
};

bagView = function () {
  page();
  const entries = Object.entries(bag).map(([k, n]) => { const [id, size] = k.split("|"); return {k, n, size, p: products.find(q => q.id == id)}; }).filter(e => e.p);
  if (!entries.length) return show(el("p", {textContent: t("empty")}));
  const update = () => { save("bag", bag); render(); };
  const picked = entries.filter(e => !skipped.has(e.k));
  const add = fn => picked.reduce((a, e) => a + fn(e.p) * e.n, 0);
  const mrp = add(p => Math.round(p.mrp)), sum = add(p => Math.round(p.price));
  const coupon = Math.round(sum * discount), delivery = sum && sum < 999 ? 99 : 0, fee = sum ? 23 : 0;
  const total = sum - coupon + delivery + fee + extra.gift + extra.donate;
  const item = e => {
    const sizes = el("select", {onchange: ev => { const nk = e.p.id + "|" + ev.target.value; bag[nk] = (bag[nk] || 0) + e.n; delete bag[e.k]; update(); }}, ...e.p.sizes.map(s => new Option(`${t("size")}: ${s}`, s)));
    sizes.value = e.size;
    const qty = el("select", {onchange: ev => { bag[e.k] = Number(ev.target.value); update(); }}, ...Array.from({length: Math.max(10, e.n)}, (_, i) => new Option(`${o(8)}: ${i + 1}`, i + 1)));
    qty.value = e.n;
    return el("div", {className: "pbox item"},
      el("input", {type: "checkbox", checked: !skipped.has(e.k), onchange: () => { skipped.has(e.k) ? skipped.delete(e.k) : skipped.add(e.k); view(); }}),
      img(e.p.image, e.p.name),
      el("div", {}, el("b", {textContent: e.p.brand}), el("p", {textContent: e.p.name}),
        el("div", {className: "row"}, ...(e.p.sizes.length ? [sizes] : []), qty), priceLine(e.p),
        btn(o(6), () => { delete bag[e.k]; update(); }, "link"),
        btn(o(7), () => { if (!wish.includes(e.p.id)) wish.push(e.p.id); save("wish", wish); delete bag[e.k]; update(); }, "link")),
      btn("✕", () => { delete bag[e.k]; update(); }, "kill"));
  };
  const line = (label, value, cls = "") => el("div", {className: "line " + cls}, el("span", {textContent: label}), el("span", {textContent: value}));
  const pin = el("input", {placeholder: t("pin"), maxLength: 6, inputMode: "numeric"});
  show(el("div", {className: "two"},
    el("div", {}, el("div", {className: "pbox row"}, pin, btn(o(4), () => toast(/^\d{6}$/.test(pin.value) ? x("ok") : t("pin")), "link")),
      el("h3", {textContent: `${picked.length}/${entries.length} ${o(5)}`}), ...entries.map(item)),
    el("div", {},
      el("h4", {textContent: o(9)}), line("🏷 SAVE10", ""), btn(discount ? o(6) : o(10), () => { discount = discount ? 0 : 0.1; view(); }),
      el("h4", {textContent: o(11)}), btn(`🎁 ₹35 ${extra.gift ? "✓" : "+"}`, () => { extra.gift = extra.gift ? 0 : 35; view(); }),
      el("h4", {textContent: `${o(12)} (${t("demo")})`}), el("div", {className: "row"}, ...[10, 20, 50, 100].map(v => btn("₹" + v, () => { extra.donate = extra.donate === v ? 0 : v; view(); }, extra.donate === v ? "primary" : ""))),
      el("h4", {textContent: o(13)}), line(o(14), rs(mrp)), line(o(15), "−" + rs(mrp - sum), "green"), line(o(16), "−" + rs(coupon)),
      line(o(17), rs(fee)), line(o(18), rs(delivery)),
      ...(extra.gift ? [line(o(11), rs(extra.gift))] : []), ...(extra.donate ? [line(o(12), rs(extra.donate))] : []),
      el("h3", {className: "line"}, el("span", {textContent: t("total")}), el("span", {textContent: rs(total)})),
      btn(t("place"), () => { if (picked.length) open(() => checkout(total)); }, "main wide"))));
};
