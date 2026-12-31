// Header layout and menu labels for the pink-purple theme
(() => {
  const header = document.querySelector("body > header"), q = $("#q");
  const go = el("button", {id: "go", textContent: "→", onclick: () => { render(); $("#grid").scrollIntoView({behavior: "smooth"}); }});
  const search = el("div", {className: "search"});
  header.prepend(search);
  search.append(el("span", {textContent: "🔍"}), q, $("#voice"), go);
  const goHome = () => { subcat = ""; cat = "all"; $("#q").value = ""; $("#brand").value = ""; render(); scrollTo({top: 0, behavior: "smooth"}); };
  $(".logo").onclick = goHome;
  // reset the floating button text so it follows the selected language
  $("#lang").addEventListener("change", () => { const fab = $("#sai-fab"); if (fab) fab.textContent = "✨ Style AI"; });
  const baseHome = home;
  home = function () {
    baseHome();
    const tabs = $("#cats").children;
    tabs[0].firstChild.textContent = t("home");
    tabs[0].firstChild.onclick = goHome;
    $("#bottom").firstChild.onclick = goHome;
    const more = tabs[tabs.length - 1];
    more.firstChild.textContent = "More ⌄";
    more.querySelector(".mega").prepend(btn(t("home"), () => pick("home")));
  };
  render();
})();
