// 1. Translations (same key order in every language)
const KEYS = "all elec men women shoes watch acc beauty home search popular low high brands add wish bag total coupon address name pin pay cod place done orders theme loading fail empty size demo fill".split(" ");
const LANG = {
en:["English","All|Electronics|Men|Women|Footwear|Watches|Accessories|Beauty|Home|Search products|Popular|Price: low to high|Price: high to low|All brands|Add to Bag|Wishlist|Bag|Total|Coupon code|Address|Full name|PIN code|Payment|Cash on delivery|Place order|Order placed|My orders|Theme|Loading…|Could not load products. Check your internet and reload.|Nothing here yet|Size|demo|Enter a name, address and 6-digit PIN"],
kn:["ಕನ್ನಡ","ಎಲ್ಲಾ|ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್|ಪುರುಷರು|ಮಹಿಳೆಯರು|ಪಾದರಕ್ಷೆ|ಗಡಿಯಾರಗಳು|ಪರಿಕರಗಳು|ಸೌಂದರ್ಯ|ಮನೆ|ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ|ಜನಪ್ರಿಯ|ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು|ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ|ಎಲ್ಲಾ ಬ್ರ್ಯಾಂಡ್‌ಗಳು|ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ|ಇಷ್ಟಪಟ್ಟಿ|ಚೀಲ|ಒಟ್ಟು|ಕೂಪನ್ ಕೋಡ್|ವಿಳಾಸ|ಪೂರ್ಣ ಹೆಸರು|ಪಿನ್ ಕೋಡ್|ಪಾವತಿ|ವಿತರಣೆಯ ಸಮಯದಲ್ಲಿ ನಗದು|ಆರ್ಡರ್ ಮಾಡಿ|ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿದೆ|ನನ್ನ ಆರ್ಡರ್‌ಗಳು|ಥೀಮ್|ಲೋಡ್ ಆಗುತ್ತಿದೆ…|ಉತ್ಪನ್ನಗಳು ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.|ಇನ್ನೂ ಏನೂ ಇಲ್ಲ|ಗಾತ್ರ|ಡೆಮೊ|ಹೆಸರು, ವಿಳಾಸ ಮತ್ತು 6 ಅಂಕಿಯ ಪಿನ್ ನಮೂದಿಸಿ"],
hi:["हिन्दी","सभी|इलेक्ट्रॉनिक्स|पुरुष|महिलाएँ|जूते-चप्पल|घड़ियाँ|एक्सेसरीज़|सौंदर्य|घर|उत्पाद खोजें|लोकप्रिय|कीमत: कम से ज़्यादा|कीमत: ज़्यादा से कम|सभी ब्रांड|बैग में डालें|विशलिस्ट|बैग|कुल|कूपन कोड|पता|पूरा नाम|पिन कोड|भुगतान|डिलीवरी पर नकद|ऑर्डर करें|ऑर्डर हो गया|मेरे ऑर्डर|थीम|लोड हो रहा है…|उत्पाद लोड नहीं हुए। इंटरनेट जाँचें।|अभी कुछ नहीं है|साइज़|डेमो|नाम, पता और 6 अंकों का पिन भरें"],
te:["తెలుగు","అన్నీ|ఎలక్ట్రానిక్స్|పురుషులు|మహిళలు|పాదరక్షలు|గడియారాలు|యాక్సెసరీలు|అందం|ఇల్లు|ఉత్పత్తులను వెతకండి|ప్రజాదరణ|ధర: తక్కువ నుండి ఎక్కువ|ధర: ఎక్కువ నుండి తక్కువ|అన్ని బ్రాండ్లు|బ్యాగ్‌లో వేయండి|విష్‌లిస్ట్|బ్యాగ్|మొత్తం|కూపన్ కోడ్|చిరునామా|పూర్తి పేరు|పిన్ కోడ్|చెల్లింపు|డెలివరీ సమయంలో నగదు|ఆర్డర్ చేయండి|ఆర్డర్ పూర్తయింది|నా ఆర్డర్లు|థీమ్|లోడ్ అవుతోంది…|ఉత్పత్తులు లోడ్ కాలేదు. ఇంటర్నెట్ చూడండి.|ఇంకా ఏమీ లేదు|సైజు|డెమో|పేరు, చిరునామా, 6 అంకెల పిన్ ఇవ్వండి"],
ta:["தமிழ்","அனைத்தும்|மின்னணுவியல்|ஆண்கள்|பெண்கள்|காலணிகள்|கடிகாரங்கள்|அணிகலன்கள்|அழகு|வீடு|பொருட்களைத் தேடுக|பிரபலமானவை|விலை: குறைவு முதல் அதிகம்|விலை: அதிகம் முதல் குறைவு|அனைத்து பிராண்டுகள்|பையில் சேர்|விருப்பப்பட்டியல்|பை|மொத்தம்|கூப்பன் குறியீடு|முகவரி|முழுப் பெயர்|அஞ்சல் குறியீடு|கட்டணம்|டெலிவரியில் பணம்|ஆர்டர் செய்|ஆர்டர் பதிவானது|என் ஆர்டர்கள்|தீம்|ஏற்றுகிறது…|பொருட்கள் ஏறவில்லை. இணையத்தைச் சரிபார்க்கவும்.|இன்னும் எதுவும் இல்லை|அளவு|டெமோ|பெயர், முகவரி, 6 இலக்க பின் உள்ளிடவும்"],
ml:["മലയാളം","എല്ലാം|ഇലക്ട്രോണിക്സ്|പുരുഷന്മാർ|സ്ത്രീകൾ|പാദരക്ഷകൾ|വാച്ചുകൾ|ആക്സസറികൾ|സൗന്ദര്യം|വീട്|ഉൽപ്പന്നങ്ങൾ തിരയുക|ജനപ്രിയം|വില: കുറഞ്ഞത് ആദ്യം|വില: കൂടിയത് ആദ്യം|എല്ലാ ബ്രാൻഡുകളും|ബാഗിൽ ചേർക്കുക|വിഷ്‌ലിസ്റ്റ്|ബാഗ്|ആകെ|കൂപ്പൺ കോഡ്|വിലാസം|പൂർണ്ണ നാമം|പിൻ കോഡ്|പേയ്മെന്റ്|ഡെലിവറി സമയത്ത് പണം|ഓർഡർ ചെയ്യുക|ഓർഡർ സ്ഥിരീകരിച്ചു|എന്റെ ഓർഡറുകൾ|തീം|ലോഡ് ചെയ്യുന്നു…|ഉൽപ്പന്നങ്ങൾ ലോഡ് ആയില്ല. ഇന്റർനെറ്റ് പരിശോധിക്കുക.|ഇതുവരെ ഒന്നുമില്ല|സൈസ്|ഡെമോ|പേര്, വിലാസം, 6 അക്ക പിൻ നൽകുക"],
mr:["मराठी","सर्व|इलेक्ट्रॉनिक्स|पुरुष|महिला|पादत्राणे|घड्याळे|ॲक्सेसरीज|सौंदर्य|घर|उत्पादने शोधा|लोकप्रिय|किंमत: कमी ते जास्त|किंमत: जास्त ते कमी|सर्व ब्रँड|बॅगमध्ये टाका|विशलिस्ट|बॅग|एकूण|कूपन कोड|पत्ता|पूर्ण नाव|पिन कोड|पेमेंट|डिलिव्हरीवेळी रोख|ऑर्डर द्या|ऑर्डर नोंदवली|माझ्या ऑर्डर|थीम|लोड होत आहे…|उत्पादने लोड झाली नाहीत. इंटरनेट तपासा.|अजून काही नाही|साइज|डेमो|नाव, पत्ता आणि 6 अंकी पिन भरा"],
bn:["বাংলা","সব|ইলেকট্রনিক্স|পুরুষ|মহিলা|জুতো|ঘড়ি|অ্যাক্সেসরিজ|সৌন্দর্য|ঘর|পণ্য খুঁজুন|জনপ্রিয়|দাম: কম থেকে বেশি|দাম: বেশি থেকে কম|সব ব্র্যান্ড|ব্যাগে যোগ করুন|উইশলিস্ট|ব্যাগ|মোট|কুপন কোড|ঠিকানা|পুরো নাম|পিন কোড|পেমেন্ট|ক্যাশ অন ডেলিভারি|অর্ডার করুন|অর্ডার হয়েছে|আমার অর্ডার|থিম|লোড হচ্ছে…|পণ্য লোড হয়নি। ইন্টারনেট দেখুন।|এখনও কিছু নেই|সাইজ|ডেমো|নাম, ঠিকানা ও ৬ সংখ্যার পিন দিন"],
gu:["ગુજરાતી","બધું|ઇલેક્ટ્રોનિક્સ|પુરુષો|મહિલાઓ|ફૂટવેર|ઘડિયાળો|એક્સેસરીઝ|સૌંદર્ય|ઘર|ઉત્પાદનો શોધો|લોકપ્રિય|કિંમત: ઓછીથી વધુ|કિંમત: વધુથી ઓછી|બધી બ્રાન્ડ|બેગમાં ઉમેરો|વિશલિસ્ટ|બેગ|કુલ|કૂપન કોડ|સરનામું|પૂરું નામ|પિન કોડ|ચુકવણી|ડિલિવરી વખતે રોકડ|ઓર્ડર કરો|ઓર્ડર થઈ ગયો|મારા ઓર્ડર|થીમ|લોડ થાય છે…|ઉત્પાદનો લોડ થયા નથી. ઇન્ટરનેટ તપાસો.|હજી કંઈ નથી|સાઇઝ|ડેમો|નામ, સરનામું અને 6 અંકનો પિન લખો"]
};
const t = k => LANG[lang][1].split("|")[KEYS.indexOf(k)];

// 2. State
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let lang = load("lang", "en"), bag = load("bag", {}), wish = load("wish", []), orders = load("orders", []);
let history = load("hist", []), products = [], cat = "all", view = null, status = "loading";

const GROUPS = {elec:"smartphones laptops tablets mobile-accessories", men:"mens-shirts", women:"womens-dresses tops", shoes:"mens-shoes womens-shoes", watch:"mens-watches womens-watches", acc:"sunglasses womens-bags womens-jewellery sports-accessories", beauty:"beauty fragrances skin-care", home:"furniture home-decoration kitchen-accessories"};
const FALLBACK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="150" y="200" text-anchor="middle" fill="#999">No image</text></svg>');

// 3. Safe DOM helpers
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids); return n;
}
function img(src, alt, cls = "") {
  const i = el("img", {src, alt, className: cls, loading: "lazy"});
  i.onerror = () => { i.onerror = null; i.src = FALLBACK; };
  return i;
}
const btn = (text, onclick, cls = "") => el("button", {textContent: text, onclick, className: cls});
const rs = n => "₹" + Math.round(n).toLocaleString("en-IN");
const priceLine = p => el("p", {}, el("b", {textContent: rs(p.price)}), el("s", {textContent: rs(p.mrp)}), el("em", {textContent: p.off + "%"}));
function toast(msg) { const x = $("#toast"); ($("#box").open ? $("#box") : document.body).append(x); x.textContent = msg; x.style.display = "block"; setTimeout(() => x.style.display = "none", 2000); }

// 4. Products with matching real photos
async function loadProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=0");
    if (!res.ok) throw 0;
    const data = await res.json();
    products = data.products.flatMap(p => {
      const group = Object.keys(GROUPS).find(g => GROUPS[g].split(" ").includes(p.category));
      if (!group) return [];
      const price = p.price * 85, off = Math.round(p.discountPercentage);
      return [{category: p.category, id: p.id, name: p.title, brand: p.brand || "Generic", group, price, off, mrp: price / (1 - off / 100), rating: p.rating, desc: p.description, image: p.thumbnail, images: p.images,
        sizes: ["men","women"].includes(group) ? ["S","M","L","XL"] : group === "shoes" ? ["6","7","8","9","10"] : []}];
    });
    status = "empty";
  } catch { status = "fail"; }
  render();
}

// 5. Rendering
function render() {
  document.documentElement.lang = lang;
  $("#q").placeholder = t("search");
  $("#theme").textContent = "◐ " + t("theme");
  $("#ordersBtn").textContent = t("orders");
  $("#wishBtn").textContent = `♡ ${t("wish")} (${wish.length})`;
  $("#bagBtn").textContent = `👜 ${t("bag")} (${Object.values(bag).reduce((a, b) => a + b, 0)})`;
  $("#cats").replaceChildren(...["all", ...Object.keys(GROUPS)].map(g => btn(t(g), () => { cat = g; $("#brand").value = ""; render(); }, g === cat ? "on" : "")));
  const brand = $("#brand").value, sort = $("#sort").value || "popular";
  const brands = [...new Set(products.filter(p => cat === "all" || p.group === cat).map(p => p.brand))].sort();
  $("#brand").replaceChildren(new Option(t("brands"), ""), ...brands.map(b => new Option(b, b)));
  $("#brand").value = brand;
  $("#sort").replaceChildren(...["popular","low","high"].map(k => new Option(t(k), k)), new Option("🆕", "new"));
  $("#sort").value = sort;
  const q = $("#q").value.trim().toLowerCase();
  const list = products.filter(p => (cat === "all" || p.group === cat) && (!subcat || p.category === subcat) && (!brand || p.brand === brand) && (!$("#top").checked || p.rating >= 4) && (!$("#rate").value || p.rating >= $("#rate").value) && (!$("#price").value || p.price <= $("#price").value) && (!$("#disc").value || p.off >= $("#disc").value) && (!$("#size").value || p.sizes.includes($("#size").value)) && `${p.name} ${p.brand} ${t(p.group)}`.toLowerCase().includes(q));
  list.sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "new" ? b.id - a.id : b.rating - a.rating);
  extras();
  home();
  const rv = $("#rate").value;
  $("#rate").replaceChildren(new Option("★", ""), ...[3, 4, 4.5].map(v => new Option(v + "★+", v)));
  $("#rate").value = rv;
  $("#hist").replaceChildren(...history.map(h => new Option(h)));
  $("#grid").replaceChildren(...(list.length ? list.map(p => el("article", {className: "card", onclick: () => { recent = [p.id, ...recent.filter(i => i !== p.id)].slice(0, 8); save("recent", recent); open(() => detail(p)); }},
    heart(p), img(p.image, p.name), el("div", {}, el("b", {textContent: p.brand}), el("p", {textContent: p.name}), el("small", {textContent: "★ " + p.rating.toFixed(1)}), priceLine(p)))) : status === "loading" ? Array.from({length: 8}, () => el("div", {className: "skel"})) : [el("p", {textContent: t("empty")})]));
  if (status === "fail") $("#grid").replaceChildren(el("p", {textContent: t("fail")}));
  if (view && $("#box").open) view();
}
function open(fn) { $("#box").className = ""; view = fn; fn(); if (!$("#box").open) $("#box").showModal(); }
const show = (...nodes) => $("#body").replaceChildren(...nodes);

// 6. Product details, wishlist, bag
function detail(p) {
  const big = img(p.images[0] || p.image, p.name, "big");
  const thumbs = el("div", {className: "thumbs"}, ...p.images.map(s => { const i = img(s, p.name); i.onclick = () => big.src = s; return i; }));
  const size = el("select", {}, ...p.sizes.map(s => new Option(`${t("size")} ${s}`, s)));
  show(big, thumbs, el("h3", {textContent: `${p.brand} – ${p.name}`}), priceLine(p), el("p", {textContent: p.desc}), el("div", {className: "row"},
    ...(p.sizes.length ? [size] : []),
    btn(t("add"), () => { const k = p.id + "|" + (size.value || ""); bag[k] = (bag[k] || 0) + 1; save("bag", bag); toast(`✓ ${t("bag")}`); render(); }, "main"),
    btn((wish.includes(p.id) ? "♥ " : "♡ ") + t("wish"), () => { wish = wish.includes(p.id) ? wish.filter(x => x !== p.id) : [...wish, p.id]; save("wish", wish); render(); }),
    btn(x("compare"), () => { if (!compare.includes(p)) compare = [...compare, p].slice(-3); render(); })),
    el("input", {placeholder: t("pin"), maxLength: 6, oninput: e => { if (/^\d{6}$/.test(e.target.value)) toast(x("ok")); }}),
    ...products.filter(s => s.group === p.group && s.id !== p.id).slice(0, 3).map(card));
}
function wishView() {
  const items = products.filter(p => wish.includes(p.id));
  show(el("h3", {textContent: t("wish")}), ...(items.length ? items.map(p => el("div", {className: "row"}, img(p.image, p.name), el("span", {textContent: p.name}), btn(t("add"), () => open(() => detail(p))))) : [el("p", {textContent: t("empty")})]));
}
let discount = 0, skipped = new Set(), extra = {gift: 0, donate: 0};
function bagView() {
  const rows = []; let sum = 0;
  for (const [k, n] of Object.entries(bag)) {
    const [id, size] = k.split("|"), p = products.find(x => x.id == id);
    if (!p) continue;
    sum += p.price * n;
    const change = d => { bag[k] += d; if (bag[k] < 1) delete bag[k]; save("bag", bag); render(); };
    rows.push(el("div", {className: "row"}, img(p.image, p.name), el("span", {textContent: `${p.name} ${size} · ${rs(p.price * n)}`}), btn("−", () => change(-1)), el("b", {textContent: n}), btn("+", () => change(1)), btn("✕", () => change(-n))));
  }
  if (!rows.length) return show(el("p", {textContent: t("empty")}));
  const total = sum * (1 - discount) + (sum < 999 ? 99 : 0);
  const code = el("input", {placeholder: t("coupon") + " (SAVE10)", onchange: e => { discount = e.target.value.trim().toUpperCase() === "SAVE10" ? 0.1 : 0; bagView(); }});
  show(el("h3", {textContent: t("bag")}), ...rows, code, el("h3", {textContent: `${t("total")}: ${rs(total)}`}), btn(t("place"), () => open(() => checkout(total)), "main"));
}

// 7. Checkout and orders (payment is simulated)
const form = {name: "", address: "", pin: "", pay: "cod"};
function checkout(total) {
  if (!user) return profileView();
  const field = (k, tag = "input") => el(tag, {placeholder: t(k), value: form[k], oninput: e => form[k] = e.target.value});
  const pay = el("select", {onchange: e => form.pay = e.target.value}, new Option(t("cod"), "cod"), new Option(`UPI (${t("demo")})`, "upi"), new Option(`Card (${t("demo")})`, "card"));
  pay.value = form.pay;
  show(el("h3", {textContent: t("address")}), field("name"), field("address", "textarea"), field("pin"), el("p", {textContent: t("pay")}), pay, el("p", {textContent: `${t("total")}: ${rs(total)}`}),
    btn(t("place"), () => {
      if (!form.name.trim() || !form.address.trim() || !/^\d{6}$/.test(form.pin)) return toast(t("fill"));
      const id = "MYN" + Date.now().toString(36).toUpperCase();
      orders.unshift({id, total, at: Date.now()}); bag = Object.fromEntries(Object.entries(bag).filter(([k]) => skipped.has(k))); skipped = new Set(); extra = {gift: 0, donate: 0}; discount = 0; save("orders", orders); save("bag", bag);
      open(() => show(el("h2", {textContent: "✓ " + t("done")}), el("p", {textContent: `${id} · ${rs(total)}`}))); render();
    }, "main"));
}
function ordersView() {
  show(el("h3", {textContent: t("orders")}), ...(orders.length ? orders.map(o => { const step = Math.min(2, Math.floor((Date.now() - (o.at || 0)) / 60000)); return el("p", {textContent: `${o.id} · ${rs(o.total)} · ${[3, 4, 5].map((i, n) => (n <= step ? "● " : "○ ") + z(i)).join(" → ")}`}); }) : [el("p", {textContent: t("empty")})]));
}


// 9. Extra labels
const XKEYS = "login profile save voice photo note assistant ask compare text recent ok price disc b1 b2 b3 novoice outfit".split(" ");
const X = {
en:"Login|Profile|Save|Voice search|Image search|Preview only. Visual product matching needs an image-search service.|Style assistant (demo)|Try: shoes under 5000|Compare|Text size|Recently viewed|Delivery available in 3–5 days (demo)|Price under|Discount|Big fashion sale|Coupon SAVE10: 10% off|Free delivery above ₹999|Voice search is not supported here|Outfit idea",
kn:"ಲಾಗಿನ್|ಪ್ರೊಫೈಲ್|ಉಳಿಸಿ|ಧ್ವನಿ ಹುಡುಕಾಟ|ಚಿತ್ರ ಹುಡುಕಾಟ|ಮುನ್ನೋಟ ಮಾತ್ರ. ಚಿತ್ರ ಹೊಂದಾಣಿಕೆಗೆ ಪ್ರತ್ಯೇಕ ಸೇವೆ ಬೇಕು.|ಶೈಲಿ ಸಹಾಯಕ (ಡೆಮೊ)|ಉದಾ: shoes 5000|ಹೋಲಿಸಿ|ಅಕ್ಷರ ಗಾತ್ರ|ಇತ್ತೀಚೆಗೆ ನೋಡಿದವು|3–5 ದಿನಗಳಲ್ಲಿ ವಿತರಣೆ (ಡೆಮೊ)|ಗರಿಷ್ಠ ಬೆಲೆ|ರಿಯಾಯಿತಿ|ದೊಡ್ಡ ಫ್ಯಾಷನ್ ಮಾರಾಟ|SAVE10 ಕೂಪನ್: 10% ರಿಯಾಯಿತಿ|₹999 ಮೇಲೆ ಉಚಿತ ವಿತರಣೆ|ಇಲ್ಲಿ ಧ್ವನಿ ಹುಡುಕಾಟ ಲಭ್ಯವಿಲ್ಲ|ಉಡುಗೆ ಸಲಹೆ",
hi:"लॉगिन|प्रोफ़ाइल|सहेजें|आवाज़ से खोज|चित्र से खोज|केवल पूर्वावलोकन। चित्र मिलान के लिए अलग सेवा चाहिए।|स्टाइल सहायक (डेमो)|जैसे: shoes 5000|तुलना|अक्षर आकार|हाल में देखे|3–5 दिन में डिलीवरी (डेमो)|अधिकतम कीमत|छूट|बड़ी फ़ैशन सेल|कूपन SAVE10: 10% छूट|₹999 से ऊपर मुफ़्त डिलीवरी|यहाँ आवाज़ खोज उपलब्ध नहीं|पहनावा सुझाव",
te:"లాగిన్|ప్రొఫైల్|సేవ్|వాయిస్ శోధన|చిత్ర శోధన|ప్రివ్యూ మాత్రమే. చిత్ర పోలికకు ప్రత్యేక సేవ కావాలి.|స్టైల్ సహాయకుడు (డెమో)|ఉదా: shoes 5000|పోల్చండి|అక్షర పరిమాణం|ఇటీవల చూసినవి|3–5 రోజుల్లో డెలివరీ (డెమో)|గరిష్ఠ ధర|తగ్గింపు|భారీ ఫ్యాషన్ సేల్|SAVE10 కూపన్: 10% తగ్గింపు|₹999 పైన ఉచిత డెలివరీ|ఇక్కడ వాయిస్ శోధన లేదు|దుస్తుల సూచన",
ta:"உள்நுழை|சுயவிவரம்|சேமி|குரல் தேடல்|படத் தேடல்|முன்னோட்டம் மட்டும். படப் பொருத்தத்திற்கு தனிச் சேவை தேவை.|ஸ்டைல் உதவியாளர் (டெமோ)|உதா: shoes 5000|ஒப்பிடு|எழுத்து அளவு|சமீபத்தில் பார்த்தவை|3–5 நாட்களில் டெலிவரி (டெமோ)|அதிகபட்ச விலை|தள்ளுபடி|பெரிய ஃபேஷன் விற்பனை|SAVE10 கூப்பன்: 10% தள்ளுபடி|₹999க்கு மேல் இலவச டெலிவரி|இங்கு குரல் தேடல் இல்லை|உடை யோசனை",
ml:"ലോഗിൻ|പ്രൊഫൈൽ|സേവ്|ശബ്ദ തിരയൽ|ചിത്ര തിരയൽ|പ്രിവ്യൂ മാത്രം. ചിത്രം തിരിച്ചറിയാൻ പ്രത്യേക സേവനം വേണം.|സ്റ്റൈൽ സഹായി (ഡെമോ)|ഉദാ: shoes 5000|താരതമ്യം|അക്ഷര വലുപ്പം|അടുത്തിടെ കണ്ടവ|3–5 ദിവസത്തിൽ ഡെലിവറി (ഡെമോ)|പരമാവധി വില|കിഴിവ്|വമ്പൻ ഫാഷൻ വിൽപ്പന|SAVE10 കൂപ്പൺ: 10% കിഴിവ്|₹999 മുകളിൽ സൗജന്യ ഡെലിവറി|ഇവിടെ ശബ്ദ തിരയൽ ലഭ്യമല്ല|വസ്ത്ര നിർദേശം",
mr:"लॉगिन|प्रोफाइल|जतन करा|आवाजाने शोध|चित्र शोध|फक्त पूर्वावलोकन. चित्र जुळवण्यासाठी वेगळी सेवा लागते.|स्टाइल सहाय्यक (डेमो)|उदा: shoes 5000|तुलना करा|अक्षर आकार|अलीकडे पाहिलेले|3–5 दिवसांत डिलिव्हरी (डेमो)|कमाल किंमत|सूट|मोठा फॅशन सेल|SAVE10 कूपन: 10% सूट|₹999 वर मोफत डिलिव्हरी|येथे आवाज शोध उपलब्ध नाही|पोशाख सूचना",
bn:"লগইন|প্রোফাইল|সংরক্ষণ|ভয়েস সার্চ|ছবি দিয়ে খোঁজ|শুধু প্রিভিউ। ছবি মেলাতে আলাদা পরিষেবা লাগে।|স্টাইল সহায়ক (ডেমো)|যেমন: shoes 5000|তুলনা|লেখার আকার|সম্প্রতি দেখা|৩–৫ দিনে ডেলিভারি (ডেমো)|সর্বোচ্চ দাম|ছাড়|বিশাল ফ্যাশন সেল|SAVE10 কুপন: ১০% ছাড়|₹999-এর উপরে ফ্রি ডেলিভারি|এখানে ভয়েস সার্চ নেই|পোশাকের পরামর্শ",
gu:"લોગિન|પ્રોફાઇલ|સાચવો|વૉઇસ શોધ|ચિત્ર શોધ|ફક્ત પૂર્વાવલોકન. ચિત્ર મેળવવા અલગ સેવા જોઈએ.|સ્ટાઇલ સહાયક (ડેમો)|દા.ત. shoes 5000|સરખામણી|અક્ષરનું કદ|તાજેતરમાં જોયેલા|3–5 દિવસમાં ડિલિવરી (ડેમો)|મહત્તમ કિંમત|ડિસ્કાઉન્ટ|મોટો ફેશન સેલ|SAVE10 કૂપન: 10% છૂટ|₹999 ઉપર મફત ડિલિવરી|અહીં વૉઇસ શોધ નથી|પોશાક સૂચન"
};
const x = k => X[lang].split("|")[XKEYS.indexOf(k)];
let user = load("user", null), recent = load("recent", []), compare = [], slide = 0, big = load("big", false);
if (user) Object.assign(form, user);
const card = p => el("div", {className: "row"}, img(p.image, p.name), el("span", {textContent: `${p.name} · ${rs(p.price)}`}), btn("→", () => open(() => detail(p))));
const list = (title, items) => show(el("h3", {textContent: title}), ...(items.length ? items.map(card) : [el("p", {textContent: t("empty")})]));

function banner() { $("#banner").textContent = x("b" + (slide % 3 + 1)); }
function extras() {
  banner();
  $("#profileBtn").textContent = user ? user.name : x("login");
  $("#aiBtn").textContent = "✨ " + x("assistant");
  $("#recentBtn").textContent = x("recent");
  $("#compareBtn").textContent = `${x("compare")} (${compare.length})`;
  $("#voice").title = x("voice"); $(".up").title = x("photo"); $("#text").title = x("text");
  const fill = (id, label, values, suffix = "") => { const s = $(id), old = s.value; s.replaceChildren(new Option(label, ""), ...values.map(v => new Option(`${label} ${v}${suffix}`, v))); s.value = old; };
  fill("#price", x("price"), [1000, 5000, 20000, 100000]);
  fill("#disc", x("disc"), [5, 10, 15], "%+");
  fill("#size", t("size"), ["S","M","L","XL","6","7","8","9","10"]);
}
function profileView() {
  const field = (k, tag = "input") => el(tag, {placeholder: t(k), value: form[k], oninput: e => form[k] = e.target.value});
  show(el("h3", {textContent: x("profile")}), field("name"), field("address", "textarea"), field("pin"),
    btn(x("save"), () => { if (!form.name.trim()) return toast(t("fill")); user = {name: form.name, address: form.address, pin: form.pin}; save("user", user); toast("✓"); render(); }, "main"));
}
function aiView() {
  const out = el("div");
  const input = el("input", {placeholder: x("ask")});
  input.onkeydown = e => {
    if (e.key !== "Enter") return;
    const q = input.value.toLowerCase(), max = Number(q.match(/\d+/)?.[0]) || Infinity;
    const group = Object.keys(GROUPS).find(g => q.includes(t(g).toLowerCase())) || (/shoe|footwear/.test(q) ? "shoes" : /women|dress/.test(q) ? "women" : /men|shirt/.test(q) ? "men" : /watch/.test(q) ? "watch" : /phone|laptop/.test(q) ? "elec" : null);
    const found = products.filter(p => (!group || p.group === group) && p.price <= max).sort((a, b) => b.rating - a.rating).slice(0, 3);
    out.replaceChildren(...(found.length ? found.map(card) : [el("p", {textContent: t("empty")})]));
  };
  const outfit = () => out.replaceChildren(...["women","shoes","watch","acc"].map(g => products.filter(p => p.group === g)).filter(a => a.length).map(a => card(a[Math.floor(Math.random() * a.length)])));
  show(el("h3", {textContent: x("assistant")}), input, btn(x("outfit"), outfit), out);
}
function compareView() {
  const row = fn => el("tr", {}, ...compare.map(p => el("td", {}, fn(p))));
  show(el("h3", {textContent: x("compare")}), compare.length ? el("table", {}, row(p => img(p.image, p.name)), row(p => p.name), row(p => p.brand), row(p => rs(p.price)), row(p => "★ " + p.rating), row(p => p.off + "%"), row(p => btn("✕", () => { compare = compare.filter(c => c !== p); render(); }))) : el("p", {textContent: t("empty")}));
}
$("#profileBtn").onclick = () => open(profileView);
$("#aiBtn").onclick = () => open(aiView);
$("#compareBtn").onclick = () => open(compareView);
$("#recentBtn").onclick = () => open(() => list(x("recent"), recent.map(id => products.find(p => p.id === id)).filter(Boolean)));
["#price","#disc","#size","#rate"].forEach(s => $(s).onchange = render);
$("#banner").onclick = () => { slide++; banner(); };
setInterval(() => { slide++; banner(); }, 4000);
const zoom = () => document.body.style.zoom = big ? 1.15 : 1;
$("#text").onclick = () => { big = !big; save("big", big); zoom(); };
zoom();
$("#voice").onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast(x("novoice"));
  const r = new SR(); r.lang = lang + "-IN";
  r.onresult = e => { $("#q").value = e.results[0][0].transcript; render(); };
  r.onerror = () => toast(x("novoice"));
  r.start();
};
$("#photo").onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const src = URL.createObjectURL(f);
  open(() => show(el("h3", {textContent: x("photo")}), img(src, f.name, "big"), el("p", {textContent: x("note")})));
  e.target.value = "";
};

// 10. Home page, mega menu, footer, tracking
const Z = {en:"Shop by category|Deals of the day|Top brands|Placed|Shipped|Delivered",kn:"ವರ್ಗದಂತೆ ಖರೀದಿಸಿ|ಇಂದಿನ ಕೊಡುಗೆಗಳು|ಪ್ರಮುಖ ಬ್ರ್ಯಾಂಡ್‌ಗಳು|ಆರ್ಡರ್ ಆಗಿದೆ|ರವಾನಿಸಲಾಗಿದೆ|ತಲುಪಿಸಲಾಗಿದೆ",hi:"श्रेणी से खरीदें|आज के ऑफ़र|टॉप ब्रांड|ऑर्डर हुआ|भेज दिया|पहुँच गया",te:"వర్గం వారీగా కొనండి|నేటి ఆఫర్లు|ప్రముఖ బ్రాండ్లు|ఆర్డర్ అయింది|పంపబడింది|అందింది",ta:"வகைப்படி வாங்குக|இன்றைய சலுகைகள்|முன்னணி பிராண்டுகள்|பதிவானது|அனுப்பப்பட்டது|வழங்கப்பட்டது",ml:"വിഭാഗം അനുസരിച്ച്|ഇന്നത്തെ ഓഫറുകൾ|പ്രമുഖ ബ്രാൻഡുകൾ|ഓർഡർ ചെയ്തു|അയച്ചു|എത്തിച്ചു",mr:"श्रेणीनुसार खरेदी|आजच्या ऑफर|टॉप ब्रँड|ऑर्डर झाली|पाठवली|पोहोचवली",bn:"বিভাগ অনুযায়ী কিনুন|আজকের অফার|সেরা ব্র্যান্ড|অর্ডার হয়েছে|পাঠানো হয়েছে|পৌঁছে গেছে",gu:"શ્રેણી મુજબ ખરીદો|આજની ઑફર|ટોચની બ્રાન્ડ|ઓર્ડર થયો|મોકલાયો|પહોંચી ગયો"};
const z = i => Z[lang].split("|")[i];
let subcat = "";
const pick = (g, brand = "", sc = "") => { subcat = sc; cat = g; $("#brand").value = ""; render(); if (brand) { $("#brand").value = brand; render(); } $("#grid").scrollIntoView({behavior: "smooth"}); };
const brandsOf = g => [...new Set(products.filter(p => g === "all" || p.group === g).map(p => p.brand))].filter(b => b !== "Generic");
const heart = p => btn(wish.includes(p.id) ? "♥" : "♡", e => { e.stopPropagation(); wish = wish.includes(p.id) ? wish.filter(i => i !== p.id) : [...wish, p.id]; save("wish", wish); render(); }, "heart");
function home() {
  $("#cats").replaceChildren(...["all", ...Object.keys(GROUPS)].map(g => el("div", {className: "navitem"}, btn(t(g), () => pick(g), g === cat ? "on" : ""),
    ...(g === "all" ? [] : [el("div", {className: "mega"}, ...brandsOf(g).slice(0, 20).map(b => btn(b, () => pick(g, b))))]))));
  const links = () => Object.keys(GROUPS).map(g => btn(t(g), () => pick(g)));
  $("#foot").replaceChildren(el("div", {}, ...links()), el("div", {}, btn(t("orders"), () => open(ordersView)), btn(t("wish"), () => open(wishView)), btn(x("profile"), () => open(profileView))), el("p", {textContent: `Myntra 2.0 · ${t("demo")}`}));
  $("#bottom").replaceChildren(btn("⌂", () => { $("#q").value = ""; pick("all"); scrollTo(0, 0); }), btn(t("wish"), () => open(wishView)), btn(`${t("bag")} (${Object.values(bag).reduce((a, b) => a + b, 0)})`, () => open(bagView)), btn(t("orders"), () => open(ordersView)));
  const show1 = !subcat && cat === "all" && !$("#q").value.trim();
  $("#banner").hidden = !show1;
  if (!show1 || !products.length) return $("#home").replaceChildren();
  const title = i => el("h2", {className: "sec", textContent: z(i)});
  const tiles = Object.keys(GROUPS).map(g => { const p = products.find(p => p.group === g); return p && el("div", {className: "tile", onclick: () => pick(g)}, img(p.image, t(g)), el("div", {textContent: t(g)})); }).filter(Boolean);
  const deals = [...products].sort((a, b) => b.off - a.off).slice(0, 10).map(p => el("div", {className: "tile", onclick: () => open(() => detail(p))}, img(p.image, p.name), el("div", {textContent: p.off + "% · " + rs(p.price)})));
  $("#home").replaceChildren(title(0), el("div", {className: "strip"}, ...tiles), title(1), el("div", {className: "strip"}, ...deals), title(2), el("div", {className: "strip"}, ...brandsOf("all").slice(0, 12).map(b => btn(b, () => pick("all", b)))));
}

// 8. Events and start
$("#lang").append(...Object.entries(LANG).map(([k, v]) => new Option(v[0], k)));
$("#lang").value = lang;
$("#lang").onchange = e => { lang = e.target.value; save("lang", lang); render(); };
$("#q").oninput = render;
$("#q").onchange = e => { const v = e.target.value.trim(); if (v) { history = [v, ...history.filter(x => x !== v)].slice(0, 5); save("hist", history); render(); } };
["#brand","#sort","#top"].forEach(s => $(s).onchange = render);
document.documentElement.classList.toggle("dark", load("dark", false));
$("#theme").onclick = () => save("dark", document.documentElement.classList.toggle("dark"));
$("#wishBtn").onclick = () => open(wishView);
$("#bagBtn").onclick = () => open(bagView);
$("#ordersBtn").onclick = () => open(ordersView);
$(".x").onclick = () => $("#box").close();
$("#box").onclose = () => view = null;
render();
loadProducts();
