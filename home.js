// Home page layout. To use your own photos (ones you have permission to use),
// put the image files in this folder and type their names here.
const MY_IMAGES = {
  banners: [],     // e.g. ["banner1.jpg", "banner2.jpg"]
  categories: {}   // e.g. {women: "women.jpg", bags: "bags.jpg"}
};

// order: bags | jewellery | sunglasses | fragrances | Shop Now | up to X% off
const H = {
en:"Handbags|Jewellery|Sunglasses|Fragrances|Shop Now|UP TO {n}% OFF",
kn:"ಕೈಚೀಲಗಳು|ಆಭರಣ|ಸನ್‌ಗ್ಲಾಸ್|ಸುಗಂಧ ದ್ರವ್ಯ|ಈಗ ಖರೀದಿಸಿ|{n}% ವರೆಗೆ ರಿಯಾಯಿತಿ",
hi:"हैंडबैग|आभूषण|धूप के चश्मे|इत्र|अभी खरीदें|{n}% तक छूट",
te:"హ్యాండ్‌బ్యాగ్‌లు|ఆభరణాలు|సన్‌గ్లాసెస్|పరిమళాలు|ఇప్పుడే కొనండి|{n}% వరకు తగ్గింపు",
ta:"கைப்பைகள்|நகைகள்|சன்கிளாஸ்|வாசனைத் திரவியங்கள்|இப்போதே வாங்கு|{n}% வரை தள்ளுபடி",
ml:"ഹാൻഡ്ബാഗുകൾ|ആഭരണങ്ങൾ|സൺഗ്ലാസ്|സുഗന്ധദ്രവ്യങ്ങൾ|ഇപ്പോൾ വാങ്ങൂ|{n}% വരെ കിഴിവ്",
mr:"हँडबॅग|दागिने|सनग्लासेस|अत्तरे|आता खरेदी करा|{n}% पर्यंत सूट",
bn:"হ্যান্ডব্যাগ|গয়না|সানগ্লাস|সুগন্ধি|এখনই কিনুন|{n}% পর্যন্ত ছাড়",
gu:"હેન્ડબેગ|ઘરેણાં|સનગ્લાસ|અત્તર|હમણાં ખરીદો|{n}% સુધી છૂટ"
};
const hw = i => H[lang].split("|")[i];
const maxOff = items => Math.max(0, ...items.map(p => p.off));
const upTo = items => hw(5).replace("{n}", maxOff(items));

// Header: menu in the middle, extra tools inside one account menu
const header = $("header");
header.insertBefore($("#cats"), $("#q"));
const menu = el("div", {className: "menu"});
["#profileBtn", "#ordersBtn", "#recentBtn", "#compareBtn", "#theme", "#voice", ".up"].forEach(s => menu.append($(s)));

header.insertBefore(el("div", {className: "account", tabIndex: 0}, "👤", menu), $("#wishBtn"));
["#aiBtn", "#text"].forEach(s => header.insertBefore($(s), $(".account")));
const side = el("button", {id: "side", onclick: () => open(bagView)});
document.body.append(side);

// Carousel
const SLIDES = ["women", "acc", "watch", "shoes"];
banner = function () {
  const i = slide % SLIDES.length, items = products.filter(p => p.group === SLIDES[i]);
  if (!items.length) return;
  const src = MY_IMAGES.banners[i] || items[0].images[0] || items[0].image;
  $("#banner").replaceChildren(el("div", {className: "slide", onclick: e => { e.stopPropagation(); pick(SLIDES[i]); }},
    img(src, t(SLIDES[i])), el("div", {}, t(SLIDES[i]), el("p", {textContent: upTo(items)}), el("small", {textContent: "+ " + hw(4)}))),
    el("div", {className: "dots", textContent: SLIDES.map((_, n) => n === i ? "●" : "○").join("")}));
};

// Offer strip and 12-tile category grid
const baseHome = home;
home = function () {
  baseHome();
  $("#cats").firstChild.firstChild.dataset.all = 1;
  side.textContent = "SAVE10 · 10%";
  const box = $("#home");
  if (!box.children.length) return;
  const tiles = [...Object.keys(GROUPS).map(g => [g, t(g), g, ""]),
    ["bags", hw(0), "acc", "womens-bags"], ["jewellery", hw(1), "acc", "womens-jewellery"],
    ["sunglasses", hw(2), "acc", "sunglasses"], ["fragrances", hw(3), "beauty", "fragrances"]];
  box.children[1].replaceWith(el("div", {className: "cgrid"}, ...tiles.map(([key, label, group, sc]) => {
    const items = products.filter(p => p.group === group && (!sc || p.category === sc));
    if (!items.length) return "";
    return el("div", {className: "ctile", onclick: () => pick(group, "", sc)},
      img(MY_IMAGES.categories[key] || items[0].images[0] || items[0].image, label),
      el("span", {textContent: label}), el("b", {textContent: upTo(items)}), el("span", {textContent: hw(4)}));
  })));
  box.prepend(el("div", {className: "offer"}, el("span", {textContent: x("b2")}), btn(hw(4), () => open(bagView), "main")));
};
$(".logo").onclick = () => { $("#q").value = ""; pick("all"); scrollTo(0, 0); };
render();
banner();
