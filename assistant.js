// Style assistant: outfit ideas for boys and girls by occasion
// Words 0-24 are clothing items, 25-33 are labels (same order in every language)
const W = {
en:"Black shirt|White jeans|Jacket|Sneakers|Watch|Kurta|Pyjama|Mojari|White shirt|Trousers|Formal shoes|T-shirt|Blue jeans|Track pants|Sports shoes|Party dress|Heels|Handbag|Jewellery|Saree|Lehenga|Top|Flats|Leggings|Sunglasses|Boy|Girl|Party|Ethnic / Wedding|Casual|Office|Gym|Type: I want to go to a party|Look",
kn:"ಕಪ್ಪು ಶರ್ಟ್|ಬಿಳಿ ಜೀನ್ಸ್|ಜಾಕೆಟ್|ಸ್ನೀಕರ್ಸ್|ಗಡಿಯಾರ|ಕುರ್ತಾ|ಪೈಜಾಮ|ಮೊಜರಿ|ಬಿಳಿ ಶರ್ಟ್|ಪ್ಯಾಂಟ್|ಫಾರ್ಮಲ್ ಶೂ|ಟೀ-ಶರ್ಟ್|ನೀಲಿ ಜೀನ್ಸ್|ಟ್ರ್ಯಾಕ್ ಪ್ಯಾಂಟ್|ಕ್ರೀಡಾ ಶೂ|ಪಾರ್ಟಿ ಡ್ರೆಸ್|ಹೀಲ್ಸ್|ಕೈಚೀಲ|ಆಭರಣ|ಸೀರೆ|ಲೆಹೆಂಗಾ|ಟಾಪ್|ಫ್ಲಾಟ್ಸ್|ಲೆಗ್ಗಿಂಗ್ಸ್|ಸನ್‌ಗ್ಲಾಸ್|ಹುಡುಗ|ಹುಡುಗಿ|ಪಾರ್ಟಿ|ಸಾಂಪ್ರದಾಯಿಕ / ಮದುವೆ|ಕ್ಯಾಶುವಲ್|ಕಚೇರಿ|ಜಿಮ್|ಬರೆಯಿರಿ: party|ಲುಕ್",
hi:"काली शर्ट|सफ़ेद जीन्स|जैकेट|स्नीकर्स|घड़ी|कुर्ता|पायजामा|मोजड़ी|सफ़ेद शर्ट|पतलून|फ़ॉर्मल जूते|टी-शर्ट|नीली जीन्स|ट्रैक पैंट|स्पोर्ट्स जूते|पार्टी ड्रेस|हील्स|हैंडबैग|आभूषण|साड़ी|लहंगा|टॉप|फ़्लैट्स|लेगिंग्स|धूप का चश्मा|लड़का|लड़की|पार्टी|पारंपरिक / शादी|कैज़ुअल|ऑफ़िस|जिम|लिखें: party|लुक",
te:"నల్ల షర్ట్|తెల్ల జీన్స్|జాకెట్|స్నీకర్స్|వాచ్|కుర్తా|పైజామా|మోజరి|తెల్ల షర్ట్|ప్యాంట్|ఫార్మల్ షూ|టీ-షర్ట్|నీలం జీన్స్|ట్రాక్ ప్యాంట్|స్పోర్ట్స్ షూ|పార్టీ డ్రెస్|హీల్స్|హ్యాండ్‌బ్యాగ్|ఆభరణాలు|చీర|లెహంగా|టాప్|ఫ్లాట్స్|లెగ్గింగ్స్|సన్‌గ్లాసెస్|అబ్బాయి|అమ్మాయి|పార్టీ|సంప్రదాయ / పెళ్లి|క్యాజువల్|ఆఫీసు|జిమ్|రాయండి: party|లుక్",
ta:"கருப்புச் சட்டை|வெள்ளை ஜீன்ஸ்|ஜாக்கெட்|ஸ்னீக்கர்ஸ்|கடிகாரம்|குர்தா|பைஜாமா|மோஜரி|வெள்ளைச் சட்டை|கால்சட்டை|ஃபார்மல் ஷூ|டி-ஷர்ட்|நீல ஜீன்ஸ்|டிராக் பேன்ட்|விளையாட்டு ஷூ|பார்ட்டி உடை|ஹீல்ஸ்|கைப்பை|நகைகள்|புடவை|லெஹங்கா|டாப்|ஃபிளாட்ஸ்|லெகிங்ஸ்|சன்கிளாஸ்|பையன்|பெண்|பார்ட்டி|பாரம்பரியம் / திருமணம்|கேஷுவல்|அலுவலகம்|ஜிம்|எழுதுக: party|தோற்றம்",
ml:"കറുത്ത ഷർട്ട്|വെള്ള ജീൻസ്|ജാക്കറ്റ്|സ്നീക്കേഴ്സ്|വാച്ച്|കുർത്ത|പൈജാമ|മോജരി|വെള്ള ഷർട്ട്|ട്രൗസർ|ഫോർമൽ ഷൂ|ടീ-ഷർട്ട്|നീല ജീൻസ്|ട്രാക്ക് പാന്റ്|സ്പോർട്സ് ഷൂ|പാർട്ടി ഡ്രസ്|ഹീൽസ്|ഹാൻഡ്ബാഗ്|ആഭരണങ്ങൾ|സാരി|ലെഹങ്ക|ടോപ്പ്|ഫ്ലാറ്റ്സ്|ലെഗ്ഗിംഗ്സ്|സൺഗ്ലാസ്|ആൺകുട്ടി|പെൺകുട്ടി|പാർട്ടി|പരമ്പരാഗതം / വിവാഹം|കാഷ്വൽ|ഓഫീസ്|ജിം|എഴുതുക: party|ലുക്ക്",
mr:"काळा शर्ट|पांढरी जीन्स|जॅकेट|स्नीकर्स|घड्याळ|कुर्ता|पायजमा|मोजडी|पांढरा शर्ट|पॅन्ट|फॉर्मल बूट|टी-शर्ट|निळी जीन्स|ट्रॅक पॅन्ट|स्पोर्ट्स शूज|पार्टी ड्रेस|हील्स|हँडबॅग|दागिने|साडी|लेहंगा|टॉप|फ्लॅट्स|लेगिंग्स|सनग्लासेस|मुलगा|मुलगी|पार्टी|पारंपरिक / लग्न|कॅज्युअल|ऑफिस|जिम|लिहा: party|लुक",
bn:"কালো শার্ট|সাদা জিন্স|জ্যাকেট|স্নিকার্স|ঘড়ি|কুর্তা|পায়জামা|মোজরি|সাদা শার্ট|ট্রাউজার|ফর্মাল জুতো|টি-শার্ট|নীল জিন্স|ট্র্যাক প্যান্ট|স্পোর্টস জুতো|পার্টি ড্রেস|হিল|হ্যান্ডব্যাগ|গয়না|শাড়ি|লেহেঙ্গা|টপ|ফ্ল্যাট|লেগিংস|সানগ্লাস|ছেলে|মেয়ে|পার্টি|ঐতিহ্য / বিয়ে|ক্যাজুয়াল|অফিস|জিম|লিখুন: party|লুক",
gu:"કાળો શર્ટ|સફેદ જીન્સ|જેકેટ|સ્નીકર્સ|ઘડિયાળ|કુર્તો|પાયજામો|મોજડી|સફેદ શર્ટ|પેન્ટ|ફોર્મલ શૂઝ|ટી-શર્ટ|વાદળી જીન્સ|ટ્રેક પેન્ટ|સ્પોર્ટ્સ શૂઝ|પાર્ટી ડ્રેસ|હીલ્સ|હેન્ડબેગ|ઘરેણાં|સાડી|લહેંગો|ટોપ|ફ્લેટ્સ|લેગિંગ્સ|સનગ્લાસ|છોકરો|છોકરી|પાર્ટી|પરંપરાગત / લગ્ન|કેઝ્યુઅલ|ઑફિસ|જીમ|લખો: party|લુક"
};
const w = i => W[lang].split("|")[i];
// occasion order: party, ethnic, casual, office, gym
const LOOKS = {
  boy: [[[0,1,2,3,4],[8,12,2,10,24]], [[5,6,7,4],[5,1,7,4]], [[11,12,3,24],[0,12,3,4]], [[8,9,10,4],[0,9,10,4]], [[11,13,14],[11,13,14,4]]],
  girl: [[[15,16,17,18],[21,1,2,16]], [[19,18,16,17],[20,18,22]], [[21,12,3,24],[15,22,17]], [[21,9,22,4],[8,9,16,17]], [[11,23,14],[21,13,14]]]
};
// which catalogue category can show a reference photo for an item
const REF = {0:"mens-shirts", 8:"mens-shirts", 3:"shoes", 10:"shoes", 14:"shoes", 16:"womens-shoes", 22:"womens-shoes", 4:"watches", 15:"womens-dresses", 21:"tops", 17:"womens-bags", 18:"womens-jewellery", 24:"sunglasses"};
const ICON = {1:"👖",2:"🧥",5:"👘",6:"👖",7:"🥿",9:"👖",11:"👕",12:"👖",13:"👖",19:"🥻",20:"👗",23:"👖"};
let who = "boy", when = 0;

function piece(id) {
  let cat = REF[id];
  if (cat === "shoes") cat = who === "boy" ? "mens-shoes" : "womens-shoes";
  if (cat === "watches") cat = who === "boy" ? "mens-watches" : "womens-watches";
  const items = products.filter(p => p.category === cat);
  const colour = id === 0 ? "black" : id === 8 ? "white" : id === 16 ? "heel" : "";
  const p = items.find(p => colour && p.name.toLowerCase().includes(colour)) || items[0];
  return el("div", {className: "piece", onclick: () => p && open(() => detail(p))},
    p ? img(p.image, w(id)) : el("div", {className: "icon", textContent: ICON[id] || "👕"}),
    el("b", {textContent: w(id)}), ...(p ? [el("p", {textContent: rs(p.price) + " →"})] : []));
}

aiView = function () {
  $("#box").classList.add("page");
  const input = el("input", {placeholder: w(32)});
  input.onkeydown = e => {
    if (e.key !== "Enter") return;
    const q = input.value.toLowerCase();
    if (/girl|women|lady|female/.test(q)) who = "girl"; else if (/boy|guy|\bmen\b|male/.test(q)) who = "boy";
    const found = [/party|birthday|club/, /ethnic|wedding|marriage|festival|traditional/, /casual|college|outing|trip/, /office|interview|formal|meeting/, /gym|sport|workout|running/].findIndex(r => r.test(q));
    if (found >= 0) when = found;
    view();
  };
  const chip = (label, on, fn) => btn(label, () => { fn(); view(); }, on ? "primary" : "");
  show(el("h2", {textContent: "✨ " + x("assistant")}), input,
    el("div", {className: "chips"}, chip("👦 " + w(25), who === "boy", () => who = "boy"), chip("👧 " + w(26), who === "girl", () => who = "girl")),
    el("div", {className: "chips"}, ...[0,1,2,3,4].map(i => chip(w(27 + i), when === i, () => when = i))),
    ...LOOKS[who][when].flatMap((look, n) => [el("h3", {textContent: `${w(33)} ${n + 1}: ${look.map(w).join(" + ")}`}), el("div", {className: "look"}, ...look.map(piece))]));
};
