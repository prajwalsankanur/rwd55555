// Myntra Style AI (rule-based). To use an AI API later, replace hear() and keep the same state (S).
(() => {
const css = `#sai-fab{position:fixed;right:18px;bottom:72px;z-index:6;background:var(--pink);color:#fff;border:0;border-radius:30px;padding:14px 18px;font-weight:800;box-shadow:0 6px 20px #0004}
#sai{position:fixed;right:18px;bottom:130px;width:min(400px,94vw);height:min(620px,72vh);z-index:6;display:flex;flex-direction:column;background:var(--bg);border-radius:16px;box-shadow:0 10px 40px #0005;overflow:hidden}
#sai header{position:static;min-height:0;padding:12px;background:linear-gradient(120deg,#3b1c5a,#ff3f6c);color:#fff;justify-content:space-between}
#sai header button{display:block;color:#fff}#sai-log{flex:1;overflow-y:auto;padding:12px}
.bot,.me{padding:9px 12px;border-radius:14px;margin:6px 0;width:fit-content;max-width:90%;background:var(--card)}.me{margin-left:auto;background:var(--pink);color:#fff}
.sai-card{display:flex;gap:10px;border:1px solid #8884;border-radius:10px;padding:8px;margin:8px 0;font-size:13px}.sai-card img{width:80px;height:100px;object-fit:contain}
.sai-card button,#sai .chips button{font-size:12px;padding:5px 8px}#sai form{display:flex;gap:6px;padding:8px}#sai form input{flex:1;min-width:0}#toast{z-index:9}`;
document.head.append(el("style", {textContent: css}));

const OCC = ["Party Wear","Birthday Outfit","College Outfit","Wedding Look","Date Night","Office Wear","Traditional Wear","Casual Wear","Vacation Outfit","Gift Shopping","Something Special"];
const BUD = {"Under ₹1,000":1000,"₹1,000–₹2,000":2000,"₹2,000–₹5,000":5000,"₹5,000–₹10,000":10000,"No limit":1e9};
const GBUD = {"Under ₹500":500,"₹500–₹1,000":1000,"₹1,000–₹2,500":2500,"₹2,500–₹5,000":5000,"₹5,000+":1e9};
const HIM = ["Boyfriend","Husband","Father","Brother"];
const COLOURS = {black:"white, silver or red",white:"navy, tan or black",blue:"white, tan or grey",red:"black, gold or nude",pink:"white, grey or silver",green:"beige, white or gold",brown:"cream, olive or gold"};
let S = {}, log = [], pending = null;

const box = el("div", {id: "sai", hidden: true}), body = el("div", {id: "sai-log"});
const input = el("input", {maxLength: 200});
const form = el("form", {onsubmit: e => { e.preventDefault(); const v = input.value.trim(); input.value = ""; if (v) hear(v); }}, input, el("button", {textContent: "➤", className: "primary"}));
box.append(el("header", {}, el("b", {textContent: "🤖 Myntra Style AI"}), el("span", {}, btn("Restart", () => start()), btn("✕", () => box.hidden = true))), body, form);
const toggle = () => { box.hidden = !box.hidden; if (!box.hidden && !log.length) start(); };
document.body.append(box, el("button", {id: "sai-fab", textContent: "✨ Style AI", onclick: toggle}));
$("#aiBtn").onclick = toggle;

const draw = m => body.append(m());
function post(make) { log.push(make); draw(make); body.scrollTop = body.scrollHeight; }
const say = text => post(() => el("div", {className: "bot", textContent: text}));
const chips = (list, fn) => post(() => el("div", {className: "chips"}, ...list.map(v => btn(v, () => fn(v)))));
function ask(key, question, list) { pending = key; say(question); chips(list, v => { post(() => el("div", {className: "me", textContent: v})); answer(key, v); }); }
function answer(key, v) { S[key] = key === "budget" ? (BUD[v] || GBUD[v]) : v; next(); }
function start() { S = {}; log = []; body.replaceChildren(); say("Hey! Welcome to your personal style assistant ✨ What are we shopping for today?"); chips(OCC, hear); say("Tap an option or type, for example: party outfit for women under 5000"); }

function hear(text) {
  post(() => el("div", {className: "me", textContent: text}));
  const q = text.toLowerCase().replace(/,/g, "");
  const has = r => r.test(q), pick = list => list.find(v => q.includes(v.toLowerCase()));
  const person = pick([...HIM, "Girlfriend", "Wife", "Best Friend", "Mother", "Sister"]);
  if (has(/gift|present/)) { S = {gift: true}; if (person) S.person = person; }
  const occ = [["party",/party/],["birthday",/birthday/],["college",/college|farewell/],["wedding",/wedding|marriage/],["date",/date|dinner/],["office",/office|interview/],["traditional",/traditional|festival/],["vacation",/vacation|trip|beach/],["casual",/casual/],["special",/special/]].find(o => has(o[1]));
  if (occ && !S.gift) S.occasion = occ[0];
  if (has(/\b(women|woman|girl|female)/)) S.who = "Women"; else if (has(/\b(men|man|boy|male)\b/)) S.who = "Men";
  const amount = q.match(/\d{3,}/);
  if (amount) S.budget = Number(amount[0]);
  const colour = pick(Object.keys(COLOURS)); if (colour) S.colour = colour;
  const style = pick(["Old Money","Minimal","Streetwear","Korean","Luxury","Elegant","Casual Chic","Trendy"]); if (style) S.style = style;
  if (!S.gift && !S.occasion) { say("Tell me the occasion, or choose one below."); return chips(OCC, hear); }
  if (pending && !occ && !amount && !person && !colour && !style && S[pending] === undefined && pending !== "budget") S[pending] = text;
  next();
}

function next() {
  pending = null;
  if (S.gift) {
    if (!S.person) return ask("person", "That's lovely! ❤️ Who is the gift for?", [...HIM, "Girlfriend", "Wife", "Best Friend", "Mother", "Sister"]);
    if (!S.occasion) return ask("occasion", "What's the occasion?", ["Birthday","Anniversary","Valentine's Day","First Meeting","Surprise Gift","Festival","Just Because"]);
    if (!S.budget) return ask("budget", "What's your budget?", Object.keys(GBUD));
    if (!S.interest) return ask("interest", "What do they enjoy?", ["Fashion","Fitness","Tech","Beauty & fragrance","Home"]);
  } else {
    if (S.occasion === "party" && !S.type) return ask("type", "Amazing! What type of party?", ["Birthday Party","Night Party","College Party","Cocktail Party","Friends Get-Together","Club Party"]);
    if (!S.who) return ask("who", "Who are we styling?", ["Women","Men"]);
    if (!S.budget) return ask("budget", "What's your budget? You can also type an amount.", Object.keys(BUD));
    if (!S.style) return ask("style", "Which style do you prefer?", ["Elegant","Luxury","Minimal","Trendy","Casual Chic","Old Money","Streetwear","Korean"]);
    if (!S.colour) return ask("colour", "Any preferred colour?", [...Object.keys(COLOURS), "Any"]);
  }
  say("✨…");
  setTimeout(() => { log.pop(); body.lastChild.remove(); products.length ? (S.gift ? gifts() : look()) : say("Products are still loading. Please try again."); }, 700);
}

const rank = items => items.sort((a, b) => {
  const c = p => S.colour && p.name.toLowerCase().includes(S.colour) ? 1 : 0;
  const s = /Luxury|Elegant/.test(S.style) ? b.price - a.price : /Minimal|Casual|Old Money/.test(S.style) ? a.price - b.price : b.rating - a.rating;
  return c(b) - c(a) || s;
});
const inCats = cats => products.filter(p => cats.split(" ").includes(p.category));
const sum = items => items.reduce((n, p) => n + Math.round(p.price), 0);
const addBag = items => { items.forEach(p => { const k = p.id + "|" + (p.sizes[1] || ""); bag[k] = (bag[k] || 0) + 1; }); save("bag", bag); render(); toast("✓ " + t("bag")); if (items.some(p => p.sizes.length)) say("Added with a default size. Please check the size in your bag."); };
const addWish = items => { wish = [...new Set([...wish, ...items.map(p => p.id)])]; save("wish", wish); render(); toast("✓ " + t("wish")); };
const show1 = fn => { box.hidden = true; open(fn); };

function card(p, label) {
  post(() => el("div", {className: "sai-card"}, img(p.image, p.name), el("div", {},
    el("small", {textContent: label}), el("p", {textContent: p.name}), el("b", {textContent: `${rs(p.price)} · ★ ${p.rating.toFixed(1)}`}),
    el("div", {className: "row"}, btn("Add to Bag", () => addBag([p]), "primary"), btn("♡", () => addWish([p])), btn("View", () => show1(() => detail(p))),
      btn("Compare", () => { compare = [...compare.filter(c => c !== p), p].slice(-3); render(); if (compare.length > 1) show1(compareView); else toast("Pick one more to compare"); }),
      btn("Cheaper", () => { const alt = inCats(p.category).filter(a => a.price < p.price).sort((a, b) => b.rating - a.rating)[0]; alt ? card(alt, "Cheaper alternative") : say("This is already the lowest priced in its category."); })))));
}

function summary(items) {
  const total = sum(items);
  say(`Total: ${rs(total)}` + (S.budget < 1e9 ? ` · Budget: ${rs(S.budget)} · Remaining: ${rs(S.budget - total)}` : ""));
  post(() => el("div", {className: "chips"}, btn("Add all to Bag", () => addBag(items), "primary"), btn("Save all to Wishlist", () => addWish(items)),
    btn("Change budget", () => { delete S.budget; next(); }), btn("Start again", start)));
}

function look() {
  const slots = (S.who === "Women"
    ? [["Outfit", /office|college|casual/.test(S.occasion) ? "tops" : "womens-dresses"], ["Footwear","womens-shoes"], ["Watch or jewellery","womens-watches womens-jewellery"], ["Handbag","womens-bags"], ["Accessory","sunglasses"]]
    : [["Shirt","mens-shirts"], ["Footwear","mens-shoes"], ["Watch","mens-watches"], ["Accessory","sunglasses"], ["Fragrance","fragrances"]]);
  const low = slots.map(s => Math.min(...inCats(s[1]).map(p => Math.round(p.price))));
  let left = S.budget; const chosen = [], missed = [];
  if (S.occasion === "traditional" || S.occasion === "wedding") say("The catalogue has no ethnic wear yet, so this is the closest dressy look.");
  slots.forEach(([label, cats], i) => {
    const fits = rank(inCats(cats).filter(p => Math.round(p.price) <= left));
    const later = low.slice(i + 1).reduce((a, b) => a + b, 0);
    const p = fits.find(p => p.price <= left - later) || fits[0];
    if (!p) return missed.push(label);
    left -= Math.round(p.price); chosen.push(p); card(p, label);
  });
  if (S.colour && COLOURS[S.colour]) say(`Colour tip: ${S.colour} pairs well with ${COLOURS[S.colour]}.`);
  if (missed.length) {
    const full = low.reduce((a, b) => a + b, 0);
    say(`These did not fit your budget: ${missed.join(", ")}. A full look starts at ${rs(full)}. May I raise the budget?`);
    chips([`Yes, use ${rs(Math.max(full, S.budget))}`], () => { S.budget = Math.max(full, S.budget); next(); });
  }
  summary(chosen);
}

function gifts() {
  const him = HIM.includes(S.person);
  let cats = him ? ["mens-watches","fragrances","mens-shoes","mens-shirts","sunglasses"] : ["womens-bags","fragrances","womens-jewellery","womens-watches","womens-dresses","skin-care"];
  const first = {Fitness: "sports-accessories", Tech: "mobile-accessories", Home: "home-decoration", "Beauty & fragrance": "fragrances"}[S.interest];
  if (first) cats = [first, ...cats.filter(c => c !== first)];
  const found = cats.map(c => rank(inCats(c).filter(p => p.price <= S.budget))[0]).filter(Boolean).slice(0, 4);
  if (!found.length) { say("Nothing in the catalogue fits that budget."); return chips(["Change budget"], () => { delete S.budget; next(); }); }
  found.forEach(p => card(p, "Gift idea"));
  const a = found[0], b = found.slice(1).find(p => sum([a, p]) <= S.budget);
  if (b) { say(`Gift combo: ${a.name} + ${b.name} = ${rs(sum([a, b]))}`); chips(["Add combo to Bag"], () => addBag([a, b])); }
  chips(["Change budget", "Start again"], v => { if (v === "Start again") return start(); delete S.budget; next(); });
}

$("#lang").addEventListener("change", () => { body.replaceChildren(); log.forEach(draw); });
})();
