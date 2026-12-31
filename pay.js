// Checkout: Address → Payment → Confirmation (payment is simulated)
const C = {
en:"Address|Payment|Mobile number|City|State|Home|Office|Standard delivery|Express delivery|Delivery by|Continue|UPI|Credit / Debit card|Demo only: no money is taken and no card or UPI details are needed|Enter name, 10-digit mobile, address, city, state and 6-digit PIN|Delivery address",
kn:"ವಿಳಾಸ|ಪಾವತಿ|ಮೊಬೈಲ್ ಸಂಖ್ಯೆ|ನಗರ|ರಾಜ್ಯ|ಮನೆ|ಕಚೇರಿ|ಸಾಮಾನ್ಯ ವಿತರಣೆ|ವೇಗದ ವಿತರಣೆ|ವಿತರಣೆ ದಿನಾಂಕ|ಮುಂದುವರಿಸಿ|UPI|ಕ್ರೆಡಿಟ್ / ಡೆಬಿಟ್ ಕಾರ್ಡ್|ಡೆಮೊ ಮಾತ್ರ: ಹಣ ಕಡಿತವಾಗುವುದಿಲ್ಲ|ಹೆಸರು, 10 ಅಂಕಿಯ ಮೊಬೈಲ್, ವಿಳಾಸ, ನಗರ, ರಾಜ್ಯ, ಪಿನ್ ನಮೂದಿಸಿ|ವಿತರಣಾ ವಿಳಾಸ",
hi:"पता|भुगतान|मोबाइल नंबर|शहर|राज्य|घर|ऑफ़िस|सामान्य डिलीवरी|तेज़ डिलीवरी|डिलीवरी की तारीख|आगे बढ़ें|UPI|क्रेडिट / डेबिट कार्ड|केवल डेमो: कोई पैसा नहीं कटेगा|नाम, 10 अंकों का मोबाइल, पता, शहर, राज्य और पिन भरें|डिलीवरी पता",
te:"చిరునామా|చెల్లింపు|మొబైల్ నంబర్|నగరం|రాష్ట్రం|ఇల్లు|ఆఫీసు|సాధారణ డెలివరీ|వేగవంతమైన డెలివరీ|డెలివరీ తేదీ|కొనసాగించు|UPI|క్రెడిట్ / డెబిట్ కార్డ్|డెమో మాత్రమే: డబ్బు తీసుకోబడదు|పేరు, 10 అంకెల మొబైల్, చిరునామా, నగరం, రాష్ట్రం, పిన్ ఇవ్వండి|డెలివరీ చిరునామా",
ta:"முகவரி|கட்டணம்|கைபேசி எண்|நகரம்|மாநிலம்|வீடு|அலுவலகம்|சாதாரண டெலிவரி|விரைவு டெலிவரி|டெலிவரி தேதி|தொடர்|UPI|கிரெடிட் / டெபிட் கார்டு|டெமோ மட்டும்: பணம் எடுக்கப்படாது|பெயர், 10 இலக்க கைபேசி, முகவரி, நகரம், மாநிலம், பின் உள்ளிடவும்|டெலிவரி முகவரி",
ml:"വിലാസം|പേയ്മെന്റ്|മൊബൈൽ നമ്പർ|നഗരം|സംസ്ഥാനം|വീട്|ഓഫീസ്|സാധാരണ ഡെലിവറി|വേഗ ഡെലിവറി|ഡെലിവറി തീയതി|തുടരുക|UPI|ക്രെഡിറ്റ് / ഡെബിറ്റ് കാർഡ്|ഡെമോ മാത്രം: പണം ഈടാക്കില്ല|പേര്, 10 അക്ക മൊബൈൽ, വിലാസം, നഗരം, സംസ്ഥാനം, പിൻ നൽകുക|ഡെലിവറി വിലാസം",
mr:"पत्ता|पेमेंट|मोबाइल क्रमांक|शहर|राज्य|घर|ऑफिस|साधी डिलिव्हरी|जलद डिलिव्हरी|डिलिव्हरी तारीख|पुढे जा|UPI|क्रेडिट / डेबिट कार्ड|फक्त डेमो: पैसे कापले जाणार नाहीत|नाव, 10 अंकी मोबाइल, पत्ता, शहर, राज्य, पिन भरा|डिलिव्हरी पत्ता",
bn:"ঠিকানা|পেমেন্ট|মোবাইল নম্বর|শহর|রাজ্য|বাড়ি|অফিস|সাধারণ ডেলিভারি|দ্রুত ডেলিভারি|ডেলিভারির তারিখ|এগিয়ে যান|UPI|ক্রেডিট / ডেবিট কার্ড|শুধু ডেমো: কোনো টাকা কাটা হবে না|নাম, ১০ সংখ্যার মোবাইল, ঠিকানা, শহর, রাজ্য, পিন দিন|ডেলিভারি ঠিকানা",
gu:"સરનામું|ચુકવણી|મોબાઇલ નંબર|શહેર|રાજ્ય|ઘર|ઑફિસ|સામાન્ય ડિલિવરી|ઝડપી ડિલિવરી|ડિલિવરી તારીખ|આગળ વધો|UPI|ક્રેડિટ / ડેબિટ કાર્ડ|ફક્ત ડેમો: પૈસા કપાશે નહીં|નામ, 10 અંકનો મોબાઇલ, સરનામું, શહેર, રાજ્ય, પિન લખો|ડિલિવરી સરનામું"
};
const c = i => C[lang].split("|")[i];
Object.assign(form, {mobile: "", city: "", state: "", type: 5, speed: "std", ...load("addr", {})});
let step = 1;
const day = days => { const d = new Date(); d.setDate(d.getDate() + days); return d.getTime(); };
const date = ms => new Date(ms).toLocaleDateString(lang + "-IN", {weekday: "short", day: "numeric", month: "short"});

checkout = function (base) {
  $("#box").classList.add("page");
  const express = form.speed === "express", total = base + (express ? 99 : 0), eta = day(express ? 2 : 5);
  const radio = (key, value, label) => el("label", {className: "pbox pick"}, el("input", {type: "radio", name: key, checked: form[key] === value, onchange: () => { form[key] = value; view(); }}), label);
  const field = (k, label, tag = "input") => el(tag, {placeholder: label, value: form[k], oninput: e => form[k] = e.target.value});
  const place = () => {
    const id = "MYN" + Date.now().toString(36).toUpperCase();
    const address = [form.name, form.address, form.city, form.state, form.pin].filter(v => v.trim()).join(", ");
    const pay = form.pay;
    orders.unshift({id, total, at: Date.now(), eta, pay});
    bag = Object.fromEntries(Object.entries(bag).filter(([k]) => skipped.has(k)));
    skipped = new Set(); extra = {gift: 0, donate: 0}; discount = 0; step = 1;
    save("orders", orders); save("bag", bag);
    open(() => show(el("div", {className: "done"}, el("h1", {textContent: "✓ " + t("done")}), el("p", {textContent: id}),
      el("h3", {textContent: `${c(9)}: ${date(eta)}`}), el("p", {textContent: `${c(15)}: ${address}`}),
      el("p", {textContent: `${t("pay")}: ${pay === "cod" ? t("cod") : pay === "upi" ? c(11) : c(12)} · ${rs(total)}`}),
      btn(t("orders"), () => open(ordersView), "main wide"))));
    $("#box").classList.add("page"); render();
  };
  const left = step === 1
    ? [el("h3", {textContent: c(15)}), field("name", t("name")), field("mobile", c(2)), field("address", t("address"), "textarea"), field("city", c(3)), field("state", c(4)), field("pin", t("pin")),
       el("div", {className: "row"}, radio("type", 5, c(5)), radio("type", 6, c(6))),
       radio("speed", "std", `${c(7)} · ${date(day(5))} · ${rs(0)}`), radio("speed", "express", `${c(8)} · ${date(day(2))} · ${rs(99)}`),
       btn(c(10), () => { const {pay, ...addr} = form; save("addr", addr); step = 2; view(); }, "main wide")]
    : [el("h3", {textContent: t("pay")}), radio("pay", "cod", "💵 " + t("cod")), radio("pay", "upi", "📱 " + c(11)), radio("pay", "card", "💳 " + c(12)),
       el("p", {textContent: c(13)}), btn(t("place"), place, "main wide"), btn("← " + c(0), () => { step = 1; view(); }, "link")];
  show(el("div", {className: "steps"}, el("span", {textContent: t("bag"), onclick: () => open(bagView)}), el("span", {textContent: c(0), className: step === 1 ? "on" : ""}), el("span", {textContent: c(1), className: step === 2 ? "on" : ""})),
    el("div", {className: "two"}, el("div", {}, ...left),
      el("div", {}, el("div", {className: "pbox"}, el("p", {textContent: `${c(9)}: ${date(eta)}`}), el("h3", {textContent: `${t("total")}: ${rs(total)}`})))));
};

ordersView = function () {
  show(el("h3", {textContent: t("orders")}), ...(orders.length ? orders.map(o => {
    const s = Math.min(2, Math.floor((Date.now() - (o.at || 0)) / 60000));
    return el("div", {className: "pbox"}, el("b", {textContent: `${o.id} · ${rs(o.total)}`}), el("p", {textContent: o.eta ? `${c(9)}: ${date(o.eta)}` : ""}),
      el("p", {textContent: [3, 4, 5].map((i, n) => (n <= s ? "● " : "○ ") + z(i)).join(" → ")}));
  }) : [el("p", {textContent: t("empty")})]));
};
$("#ordersBtn").onclick = () => open(ordersView);
