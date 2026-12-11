let language = "km";
let activeMode = "details";
let activeExplorerSign = "aries";
let activeExplorerFilter = "all";
let lastResultState = null;

const ELEMENT_ICONS = {
  fire: "🔥",
  earth: "🌱",
  air: "💨",
  water: "💧"
};

const MODALITY_LABELS = {
  cardinal: { km: "ថាមពលផ្តួចផ្តើម", en: "Cardinal" },
  fixed: { km: "ថាមពលរឹងមាំ", en: "Fixed" },
  mutable: { km: "ថាមពលបត់បែន", en: "Mutable" }
};

const ZODIAC_SIGNS = [
  {
    id: "aries", index: 0, symbol: "♈",
    km: "មេសៈ", en: "Aries",
    datesKm: "២១ មីនា – ១៩ មេសា", datesEn: "Mar 21 – Apr 19",
    start: [3, 21], end: [4, 19],
    element: "fire", elementKm: "ភ្លើង", elementEn: "Fire", modality: "cardinal",
    traitsKm: "ស្វាហាប់ ក្លាហាន ស្មោះត្រង់ និងចូលចិត្តភាពជាអ្នកដឹកនាំ ប៉ុន្តែឆាប់ខឹង និងចិត្តរហ័ស។",
    traitsEn: "Energetic, bold, honest, and natural leader, though quick-tempered and impulsive.",
    strengthKm: "ការលើកទឹកចិត្តខ្ពស់ ភាពស្មោះត្រង់ត្រង់ទៅត្រង់មក និងថាមពលវិជ្ជមាន",
    strengthEn: "High motivation, direct honesty, and vibrant positive energy",
    challengeKm: "ការចង់ឈ្នះរៀងខ្លួន ភាពឆាប់ខឹង និងខ្វះការអត់ធ្មត់",
    challengeEn: "Competitive ego, quick temper, and impatience"
  },
  {
    id: "taurus", index: 1, symbol: "♉",
    km: "ឧសភៈ", en: "Taurus",
    datesKm: "២០ មេសា – ២០ ឧសភា", datesEn: "Apr 20 – May 20",
    start: [4, 20], end: [5, 20],
    element: "earth", elementKm: "ដី", elementEn: "Earth", modality: "fixed",
    traitsKm: "ស្ងប់ស្ងាត់ ម៉ឺងម៉ាត់ ស្មោះស្ម័គ្រ និងស្រឡាញ់ស្ថិរភាព ប៉ុន្តែរឹងរូសបន្តិច។",
    traitsEn: "Calm, reliable, loyal, and stability-focused, though sometimes stubborn.",
    strengthKm: "ភាពស្មោះត្រង់យូរអង្វែង ការយកចិត្តទុកដាក់ និងស្ថិរភាពជីវិត",
    strengthEn: "Long-term loyalty, steadiness, and practical care",
    challengeKm: "ការរឹងរូសមិនងាយប្តូរគំនិត និងមិនចូលចិត្តការផ្លាស់ប្តូរភ្លាមៗ",
    challengeEn: "Stubbornness and resistance to sudden change"
  },
  {
    id: "gemini", index: 2, symbol: "♊",
    km: "មិថុនៈ", en: "Gemini",
    datesKm: "២១ ឧសភា – ២០ មិថុនា", datesEn: "May 21 – Jun 20",
    start: [5, 21], end: [6, 20],
    element: "air", elementKm: "ខ្យល់", elementEn: "Air", modality: "mutable",
    traitsKm: "ឆ្លាតវៃ ពូកែនិយាយ ចូលចិត្តរៀនសូត្រអ្វីថ្មីៗ និងរួសរាយរាក់ទាក់ ប៉ុន្តែចិត្តឆាប់ប្រែប្រួល។",
    traitsEn: "Witty, communicative, curious, and adaptable, though sometimes indecisive.",
    strengthKm: "ការសន្ទនារស់រវើក ភាពបត់បែន និងគំនិតច្នៃប្រឌិត",
    strengthEn: "Lively conversation, adaptability, and fresh ideas",
    challengeKm: "ការផ្លាស់ប្តូរអារម្មណ៍លឿន និងខ្វះភាពប្រាកដប្រជា",
    challengeEn: "Restlessness and changing moods"
  },
  {
    id: "cancer", index: 3, symbol: "♋",
    km: "កក្កដៈ", en: "Cancer",
    datesKm: "២១ មិថុនា – ២២ កក្កដា", datesEn: "Jun 21 – Jul 22",
    start: [6, 21], end: [7, 22],
    element: "water", elementKm: "ទឹក", elementEn: "Water", modality: "cardinal",
    traitsKm: "ទន់ភ្លន់ យកចិត្តទុកដាក់ ស្រឡាញ់គ្រួសារ និងមានវិចារណញាណខ្ពស់ ប៉ុន្តែងាយរងអារម្មណ៍។",
    traitsEn: "Caring, family-oriented, intuitive, and protective, though emotionally sensitive.",
    strengthKm: "ភាពកក់ក្តៅ ការថែទាំ និងការយល់ចិត្តគ្នាយ៉ាងជ្រាលជ្រៅ",
    strengthEn: "Emotional warmth, nurturing care, and deep empathy",
    challengeKm: "ភាពងាយអន់ចិត្ត និងការលាក់អារម្មណ៍ទុកក្នុងចិត្ត",
    challengeEn: "Oversensitivity and retreating into a shell"
  },
  {
    id: "leo", index: 4, symbol: "♌",
    km: "សីហៈ", en: "Leo",
    datesKm: "២៣ កក្កដា – ២២ សីហា", datesEn: "Jul 23 – Aug 22",
    start: [7, 23], end: [8, 22],
    element: "fire", elementKm: "ភ្លើង", elementEn: "Fire", modality: "fixed",
    traitsKm: "មានទំនុកចិត្ត ចិត្តទូលាយ ស្មោះត្រង់ និងមានមន្តស្នេហ៍ ប៉ុន្តែចូលចិត្តការសរសើរ។",
    traitsEn: "Confident, generous, warm-hearted, and charismatic, though prideful at times.",
    strengthKm: "ភាពកក់ក្តៅ ចិត្តល្អ និងការការពារមនុស្សជាទីស្រឡាញ់",
    strengthEn: "Generosity, devotion, and uplifting warmth",
    challengeKm: "មោទនភាពខ្ពស់ និងការមិនព្រមចុះចាញ់គ្នា",
    challengeEn: "Strong pride and wanting to be in the spotlight"
  },
  {
    id: "virgo", index: 5, symbol: "♍",
    km: "កញ្ញា", en: "Virgo",
    datesKm: "២៣ សីហា – ២២ កញ្ញា", datesEn: "Aug 23 – Sep 22",
    start: [8, 23], end: [9, 22],
    element: "earth", elementKm: "ដី", elementEn: "Earth", modality: "mutable",
    traitsKm: "ហ្មត់ចត់ មានរបៀបរៀបរយ ឆ្លាតវៃ និងចូលចិត្តជួយអ្នកដទៃ ប៉ុន្តែគិតច្រើន និងរិះគន់លម្អិត។",
    traitsEn: "Detail-oriented, organized, thoughtful, and helpful, though prone to overthinking.",
    strengthKm: "ភាពទៀងទាត់ ការជួយគ្នាជាក់ស្តែង និងការគិតពិចារណាល្អិតល្អន់",
    strengthEn: "Reliability, practical support, and thoughtful planning",
    challengeKm: "ការរិះគន់លម្អិតពេក និងការព្រួយបារម្ភហួសហេតុ",
    challengeEn: "Over-criticism and excessive worrying"
  },
  {
    id: "libra", index: 6, symbol: "♎",
    km: "តុលា", en: "Libra",
    datesKm: "២៣ កញ្ញា – ២២ តុលា", datesEn: "Sep 23 – Oct 22",
    start: [9, 23], end: [10, 22],
    element: "air", elementKm: "ខ្យល់", elementEn: "Air", modality: "cardinal",
    traitsKm: "ស្រឡាញ់សន្តិភាព យុត្តិធម៌ មានសុជីវធម៌ និងចេះសម្របសម្រួល ប៉ុន្តែស្ទាក់ស្ទើរក្នុងការសម្រេចចិត្ត។",
    traitsEn: "Harmonious, fair, charming, and diplomatic, though sometimes indecisive.",
    strengthKm: "ភាពទន់ភ្លន់ ការចេះស្តាប់ និងការរក្សាតុល្យភាពក្នុងទំនាក់ទំនង",
    strengthEn: "Diplomacy, fairness, and striving for peaceful harmony",
    challengeKm: "ការគេចវេសពីបញ្ហា និងភាពស្ទាក់ស្ទើរក្នុងការសម្រេចចិត្ត",
    challengeEn: "Indecisiveness and avoiding necessary confrontation"
  },
  {
    id: "scorpio", index: 7, symbol: "♏",
    km: "វិច្ឆិកា", en: "Scorpio",
    datesKm: "២៣ តុលា – ២១ វិច្ឆិកា", datesEn: "Oct 23 – Nov 21",
    start: [10, 23], end: [11, 21],
    element: "water", elementKm: "ទឹក", elementEn: "Water", modality: "fixed",
    traitsKm: "មុតមាំ អាថ៌កំបាំង ស្មោះត្រង់ជ្រាលជ្រៅ និងតស៊ូ ប៉ុន្តែងាយប្រច័ណ្ឌ និងរក្សាអារម្មណ៍ក្នុងចិត្ត។",
    traitsEn: "Passionate, perceptive, deeply loyal, and determined, though guarded and intense.",
    strengthKm: "ភក្តីភាពជ្រាលជ្រៅ ភាពស្មោះស្ម័គ្រ និងការយល់ដឹងពីអារម្មណ៍ពិត",
    strengthEn: "Deep devotion, emotional intensity, and strong intuition",
    challengeKm: "ការសង្ស័យ ភាពប្រច័ណ្ឌ និងការលំបាកក្នុងការទុកចិត្តភ្លាមៗ",
    challengeEn: "Jealousy, possessiveness, and reluctance to open up"
  },
  {
    id: "sagittarius", index: 8, symbol: "♐",
    km: "ធ្នូ", en: "Sagittarius",
    datesKm: "២២ វិច្ឆិកា – ២១ ធ្នូ", datesEn: "Nov 22 – Dec 21",
    start: [11, 22], end: [12, 21],
    element: "fire", elementKm: "ភ្លើង", elementEn: "Fire", modality: "mutable",
    traitsKm: "សុទិដ្ឋិនិយម ស្រឡាញ់សេរីភាព ចូលចិត្តផ្សងព្រេង និងស្មោះត្រង់ ប៉ុន្តែនិយាយត្រង់ពេក។",
    traitsEn: "Optimistic, freedom-loving, adventurous, and candid, though sometimes blunt.",
    strengthKm: "ភាពរីករាយ ការបើកចិត្តទូលាយ និងការជំរុញគ្នាទៅមុខ",
    strengthEn: "Optimism, open-mindedness, and shared sense of adventure",
    challengeKm: "ការស្រឡាញ់សេរីភាពហួស និងសម្តីត្រង់ពេកដែលអាចប៉ះពាល់អារម្មណ៍",
    challengeEn: "Restlessness for freedom and overly blunt remarks"
  },
  {
    id: "capricorn", index: 9, symbol: "♑",
    km: "មករៈ", en: "Capricorn",
    datesKm: "២២ ធ្នូ – ១៩ មករា", datesEn: "Dec 22 – Jan 19",
    start: [12, 22], end: [1, 19],
    element: "earth", elementKm: "ដី", elementEn: "Earth", modality: "cardinal",
    traitsKm: "ឧស្សាហ៍ព្យាយាម មានទំនួលខុសត្រូវ ម៉ឺងម៉ាត់ និងគិតវែងឆ្ងាយ ប៉ុន្តែតឹងរ៉ឹង និងមិនសូវបង្ហាញអារម្មណ៍។",
    traitsEn: "Ambitious, responsible, disciplined, and practical, though reserved and serious.",
    strengthKm: "ទំនួលខុសត្រូវខ្ពស់ ការកសាងអនាគតរួមគ្នា និងភាពជឿជាក់បាន",
    strengthEn: "Strong responsibility, long-term commitment, and dependability",
    challengeKm: "ភាពម៉ឺងម៉ាត់ពេក ផ្តោតលើការងារខ្លាំង និងមិនសូវបញ្ចេញមនោសញ្ចេតនា",
    challengeEn: "Workaholic tendencies and emotional reserve"
  },
  {
    id: "aquarius", index: 10, symbol: "♒",
    km: "កុម្ភៈ", en: "Aquarius",
    datesKm: "២០ មករា – ១៨ កុម្ភៈ", datesEn: "Jan 20 – Feb 18",
    start: [1, 20], end: [2, 18],
    element: "air", elementKm: "ខ្យល់", elementEn: "Air", modality: "fixed",
    traitsKm: "ឯករាជ្យ គំនិតថ្មីប្លែក មិត្តភាពល្អ និងមានចក្ខុវិស័យ ប៉ុន្តែហាក់ដូចជាឃ្លាតឆ្ងាយខាងអារម្មណ៍។",
    traitsEn: "Independent, inventive, friendly, and visionary, though emotionally detached at times.",
    strengthKm: "ការគោរពសេរីភាពគ្នា មិត្តភាពរឹងមាំ និងគំនិតទំនើប",
    strengthEn: "Mutual respect for independence, friendship, and progressive ideas",
    challengeKm: "ភាពត្រជាក់ខាងអារម្មណ៍ និងការចង់នៅដាច់ដោយឡែក",
    challengeEn: "Emotional detachment and unpredictability"
  },
  {
    id: "pisces", index: 11, symbol: "♓",
    km: "មីនៈ", en: "Pisces",
    datesKm: "១៩ កុម្ភៈ – ២០ មីនា", datesEn: "Feb 19 – Mar 20",
    start: [2, 19], end: [3, 20],
    element: "water", elementKm: "ទឹក", elementEn: "Water", modality: "mutable",
    traitsKm: "សប្បុរស មនោសញ្ចេតនាជ្រាលជ្រៅ ស្រមើស្រមៃ និងយល់ចិត្តអ្នកដទៃ ប៉ុន្តែងាយរងឥទ្ធិពល។",
    traitsEn: "Compassionate, romantic, imaginative, and empathetic, though easily overwhelmed.",
    strengthKm: "ភាពផ្អែមល្ហែម ការអធ្យាស្រ័យខ្ពស់ និងការតភ្ជាប់ផ្លូវចិត្ត",
    strengthEn: "Deep compassion, romance, and spiritual understanding",
    challengeKm: "ការស្រមើស្រមៃហួសការពិត និងការមិនច្បាស់លាស់",
    challengeEn: "Escapism and difficulty setting firm boundaries"
  }
];

const ZODIAC_MAP = Object.fromEntries(ZODIAC_SIGNS.map(z => [z.id, z]));

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getSignLabel(sign, lang = language) {
  return lang === "km"
    ? `${sign.symbol} ${sign.km} (${sign.en})`
    : `${sign.symbol} ${sign.en} (${sign.km})`;
}

function getSignShort(sign, lang = language) {
  return `${sign.symbol} ${lang === "km" ? sign.km : sign.en}`;
}

function getZodiacFromDate(dateStr) {
  if (!dateStr || !dateStr.includes("-")) return "";
  const parts = dateStr.split("-");
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  if (!month || !day) return "";
  for (const sign of ZODIAC_SIGNS) {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;
    if ((month === sm && day >= sd) || (month === em && day <= ed)) return sign.id;
  }
  return "";
}

function getSignCategory(idA, idB) {
  const a = ZODIAC_MAP[idA];
  const b = ZODIAC_MAP[idB];
  const diff = Math.abs(a.index - b.index);
  const dist = Math.min(diff, 12 - diff);
  if (dist === 4 || dist === 2 || dist === 0) return "compatible";
  if (dist === 6 || dist === 1) return "moderate";
  return "incompatible";
}

function getSignGroups(signId) {
  const compatible = [];
  const moderate = [];
  const incompatible = [];
  ZODIAC_SIGNS.forEach(other => {
    const cat = getSignCategory(signId, other.id);
    if (cat === "compatible") compatible.push(other);
    else if (cat === "moderate") moderate.push(other);
    else incompatible.push(other);
  });
  return { compatible, moderate, incompatible };
}

function getHarmonyAdvice(a, b, level) {
  if (a.modality === "fixed" && b.modality === "fixed" && a.id !== b.id) {
    return {
      km: `ដោយសារ ${a.km} និង ${b.km} សុទ្ធតែមាន${MODALITY_LABELS.fixed.km} ចូរជៀសវាងការប្រកាន់ជំហររឹងរូសរៀងខ្លួន ហើយរៀនចែកវេនគ្នាស្តាប់ និងសម្របសម្រួល។`,
      en: `Since both ${a.en} and ${b.en} are Fixed signs, avoid stubborn standoffs by taking turns compromising and staying open to each other's view.`
    };
  }
  if (level === "high") {
    return {
      km: `ទំនាក់ទំនងនេះមានមូលដ្ឋានគ្រឹះរឹងមាំ។ ចូរបន្តផ្តល់ការគោរព និងបង្ហាញការដឹងគុណចំពោះភាពស្មោះត្រង់របស់គ្នាជាប្រចាំ ដើម្បីរក្សាភាពស្រស់ថ្លាយូរអង្វែង។`,
      en: `You share a naturally strong foundation. Keep appreciating each other's strengths openly and leave room for shared adventures to keep the bond fresh.`
    };
  }
  if (level === "mid") {
    return {
      km: `ភាពខុសគ្នារវាង ${a.km} និង ${b.km} អាចក្លាយជាចំណុចពិសេស ប្រសិនបើអ្នកទាំងពីរនិយាយត្រង់ទៅត្រង់មកដោយទន់ភ្លន់ និងទទួលយកចង្វាក់ជីវិតខុសគ្នា។`,
      en: `Differences between ${a.en} and ${b.en} can become a healthy balance if you communicate gently and respect each other's natural pace.`
    };
  }
  return {
    km: `ទោះបីតារានិករទាំងពីរមិនសូវត្រូវគ្នាក៏ដោយ ក៏អាចកសាងភាពចុះសម្រុងបានតាមរយៈការកំណត់ព្រំដែនច្បាស់លាស់ ការអត់ធ្មត់ និងការមិនវិនិច្ឆ័យគ្នាពេលមានអារម្មណ៍តានតឹង។`,
    en: `Even challenging pairings can work with clear boundaries, patience during heated moments, and conscious effort to value your partner's different style.`
  };
}

function evaluateZodiacMatch(idA, idB) {
  const a = ZODIAC_MAP[idA];
  const b = ZODIAC_MAP[idB];
  const diff = Math.abs(a.index - b.index);
  const dist = Math.min(diff, 12 - diff);
  const jitter = (a.index + b.index) % 4;
  const elPair = [a.element, b.element].sort().join("-");

  let baseScore, level, labelKm, labelEn, summaryKm, summaryEn;
  let compatKm, compatEn, incompatKm, incompatEn;
  let emotionBase, commBase, valuesBase;

  if (dist === 4) {
    baseScore = 91 + jitter;
    level = "high";
    labelKm = "ត្រូវគ្នាខ្លាំង (ធាតុដូចគ្នា)";
    labelEn = "Highly Compatible (Same Element)";
    emotionBase = 90 + jitter;
    commBase = 89 + jitter;
    valuesBase = 92 + jitter;
    summaryKm = `${a.km} និង ${b.km} សុទ្ធតែស្ថិតក្នុងធាតុ${a.elementKm}ដូចគ្នា ដែលបង្កើតបានជាភាពស៊ីសង្វាក់គ្នាដោយធម្មជាតិ យល់ចិត្តគ្នាលឿន និងមានថាមពលរួមគ្នាខ្លាំង។`;
    summaryEn = `${a.en} and ${b.en} share the ${a.elementEn} element, creating natural harmony, effortless understanding, and strong mutual momentum.`;
    compatKm = `${a.strengthKm} រួមផ្សំនឹង ${b.strengthKm} ធ្វើឱ្យទំនាក់ទំនងមានភាពជឿជាក់ និងជួយជ្រោមជ្រែងគ្នាទៅមុខ។`;
    compatEn = `${a.strengthEn} pairs smoothly with ${b.strengthEn}, building trust and shared enthusiasm.`;
    incompatKm = `ដោយសារមានលក្ខណៈធាតុដូចគ្នា (${a.elementKm}) ពេលមានជម្លោះអាចមាន ${a.challengeKm} ឬ ${b.challengeKm} ដូចគ្នា។`;
    incompatEn = `Because both share ${a.elementEn} traits, conflicts can amplify ${a.challengeEn.toLowerCase()} or ${b.challengeEn.toLowerCase()}.`;
  } else if (dist === 2) {
    baseScore = 84 + jitter;
    level = "high";
    labelKm = "ត្រូវគ្នាល្អ (ធាតុបំពេញគ្នា)";
    labelEn = "Compatible (Complementary Elements)";
    emotionBase = 83 + jitter;
    commBase = 88 + jitter;
    valuesBase = 82 + jitter;
    summaryKm = `${a.km} (ធាតុ${a.elementKm}) និង ${b.km} (ធាតុ${b.elementKm}) ជាធាតុដែលជួយបំពេញគ្នាទៅវិញទៅមក ធ្វើឱ្យទំនាក់ទំនងមានភាពរស់រវើក និងរីកចម្រើន។`;
    summaryEn = `${a.en} (${a.elementEn}) and ${b.en} (${b.elementEn}) naturally support each other, bringing balance, lively communication, and steady growth.`;
    compatKm = `ភាពខុសគ្នាបន្តិចបន្តួចជួយបំពេញចំណុចខ្វះខាតគ្នា — ${a.strengthKm} ត្រូវគ្នាយ៉ាងល្អជាមួយ ${b.strengthKm}។`;
    compatEn = `Differences complement each other well — ${a.strengthEn} blends effectively with ${b.strengthEn}.`;
    incompatKm = `របៀបគិត និងល្បឿនជីវិតអាចខុសគ្នាខ្លះ ដោយត្រូវប្រយ័ត្នលើ ${a.challengeKm} និង ${b.challengeKm}។`;
    incompatEn = `Different paces can cause minor misunderstandings around ${a.challengeEn.toLowerCase()} and ${b.challengeEn.toLowerCase()}.`;
  } else if (dist === 0) {
    baseScore = 79 + jitter;
    level = "high";
    labelKm = "ត្រូវគ្នា (តារានិករដូចគ្នា)";
    labelEn = "Compatible (Same Sign)";
    emotionBase = 82 + jitter;
    commBase = 80 + jitter;
    valuesBase = 81 + jitter;
    summaryKm = `អ្នកទាំងពីរសុទ្ធតែជាតារានិករ${a.km}ដូចគ្នា ដូច្នេះអ្នកយល់ពីអារម្មណ៍ គោលបំណង និងចំណង់ចំណូលចិត្តរបស់គ្នាបានយ៉ាងឆាប់រហ័ស។`;
    summaryEn = `Both share the ${a.en} sign, meaning you intuitively recognize each other's instincts, desires, and emotional rhythm.`;
    compatKm = `មានទស្សនៈ និងតម្លៃដូចគ្នា រួមមាន ${a.strengthKm}។`;
    compatEn = `Shared values and natural mirroring, especially ${a.strengthEn.toLowerCase()}.`;
    incompatKm = `ចំណុចខ្សោយដូចគ្នាអាចកើនទ្វេដង ជាពិសេស ${a.challengeKm} នៅពេលមិនព្រមបន្ទន់ឥរិយាបថ។`;
    incompatEn = `Shared blind spots can double up, especially ${a.challengeEn.toLowerCase()} during disagreements.`;
  } else if (dist === 6) {
    baseScore = 67 + jitter;
    level = "mid";
    labelKm = "ត្រូវគ្នាមធ្យម (ផ្ទុយគ្នា តែទាក់ទាញគ្នា)";
    labelEn = "Moderate (Opposite Signs)";
    emotionBase = 71 + jitter;
    commBase = 65 + jitter;
    valuesBase = 66 + jitter;
    summaryKm = `${a.km} និង ${b.km} ស្ថិតនៅទីតាំងផ្ទុយគ្នាលើរង្វង់តារានិករ។ ភាពផ្ទុយគ្នានេះបង្កើតភាពទាក់ទាញខ្លាំង ប៉ុន្តែក៏ត្រូវការការសម្របសម្រួលខ្ពស់ដែរ។`;
    summaryEn = `${a.en} and ${b.en} sit opposite each other on the zodiac wheel. Opposites create strong magnetic attraction, yet require conscious compromise.`;
    compatKm = `ម្នាក់មានអ្វីដែលម្នាក់ទៀតខ្វះ — ${a.strengthKm} អាចជួយបំពេញ ${b.strengthKm} បើចេះបើកចិត្តទទួល។`;
    compatEn = `Each supplies what the other lacks — ${a.strengthEn} can balance ${b.strengthEn} with mutual openness.`;
    incompatKm = `ទស្សនៈផ្ទុយគ្នាអាចបង្កភាពតានតឹងរវាង ${a.challengeKm} និង ${b.challengeKm}។`;
    incompatEn = `Polar-opposite perspectives can spark tension between ${a.challengeEn.toLowerCase()} and ${b.challengeEn.toLowerCase()}.`;
  } else if (dist === 1) {
    baseScore = 52 + jitter;
    level = "mid";
    labelKm = "មិនសូវត្រូវគ្នា (ត្រូវការការអត់ធ្មត់)";
    labelEn = "Low Compatibility (Needs Patience)";
    emotionBase = 54 + jitter;
    commBase = 51 + jitter;
    valuesBase = 52 + jitter;
    summaryKm = `${a.km} (ធាតុ${a.elementKm}) និង ${b.km} (ធាតុ${b.elementKm}) នៅជាប់គ្នា ប៉ុន្តែមានលក្ខណៈធាតុ និងទម្លាប់រស់នៅខុសគ្នាខ្លាំង។`;
    summaryEn = `${a.en} (${a.elementEn}) and ${b.en} (${b.elementEn}) sit side by side, yet operate with very different elements and daily habits.`;
    compatKm = `បើចេះរៀនសូត្រពីគ្នា ${a.strengthKm} និង ${b.strengthKm} អាចបង្កើតបទពិសោធន៍ថ្មីដល់គ្នា។`;
    compatEn = `With patience, ${a.strengthEn} and ${b.strengthEn} offer fresh perspectives to one another.`;
    incompatKm = `ងាយយល់ច្រឡំគ្នាដោយសារ ${a.challengeKm} ប៉ះទង្គិចនឹង ${b.challengeKm}។`;
    incompatEn = `Frequent misunderstandings arise when ${a.challengeEn.toLowerCase()} meets ${b.challengeEn.toLowerCase()}.`;
  } else {
    baseScore = (dist === 3 ? 41 : 37) + jitter;
    level = "low";
    labelKm = dist === 3 ? "មិនត្រូវគ្នា (ងាយប៉ះទង្គិចគ្នា)" : "មិនត្រូវគ្នាខ្លាំង (ខុសទិសដៅគ្នា)";
    labelEn = dist === 3 ? "Incompatible (Clashing Dynamics)" : "Incompatible (Different Wavelengths)";
    emotionBase = baseScore + 2;
    commBase = baseScore - 3;
    valuesBase = baseScore + 1;
    const elementClashKm = (elPair === "fire-water") ? "ធាតុភ្លើង និងធាតុទឹកងាយពន្លត់គ្នា"
      : (elPair === "air-earth") ? "ធាតុខ្យល់ និងធាតុដីមានល្បឿនគិតខុសគ្នាខ្លាំង"
      : "របៀបបញ្ចេញអារម្មណ៍ និងគោលដៅជីវិតខុសគ្នា";
    const elementClashEn = (elPair === "fire-water") ? "Fire and Water can easily dampen or overwhelm each other"
      : (elPair === "air-earth") ? "Air and Earth move at very different speeds and priorities"
      : "emotional expression and life priorities pull in different directions";
    summaryKm = `${a.km} (ធាតុ${a.elementKm}) និង ${b.km} (ធាតុ${b.elementKm}) មានភាពមិនត្រូវគ្នាខ្ពស់ ព្រោះ${elementClashKm} ទាមទារការយោគយល់ និងការផ្លាស់ប្តូរច្រើនពីទាំងសងខាង។`;
    summaryEn = `${a.en} (${a.elementEn}) and ${b.en} (${b.elementEn}) have strong incompatibility because ${elementClashEn}, demanding major compromise from both sides.`;
    compatKm = `ទោះមិនត្រូវគ្នា ក៏អាចរៀនពីភាពខ្លាំងរៀងខ្លួនដូចជា ${a.strengthKm} និង ${b.strengthKm} បើមានការគោរពគ្នា។`;
    compatEn = `Even with friction, mutual respect lets each learn from ${a.strengthEn.toLowerCase()} and ${b.strengthEn.toLowerCase()}.`;
    incompatKm = `ការប៉ះទង្គិចខ្លាំងកើតចេញពី ${a.challengeKm} ជាមួយ ${b.challengeKm} ដែលធ្វើឱ្យការទំនាក់ទំនងងាយនឿយហត់។`;
    incompatEn = `Sharp friction stems from ${a.challengeEn.toLowerCase()} clashing with ${b.challengeEn.toLowerCase()}, making communication tiring.`;
  }

  const advice = getHarmonyAdvice(a, b, level);

  return {
    a, b,
    score: Math.min(98, Math.max(30, baseScore)),
    emotion: Math.min(98, Math.max(28, emotionBase)),
    comm: Math.min(98, Math.max(28, commBase)),
    values: Math.min(98, Math.max(28, valuesBase)),
    level, labelKm, labelEn,
    summaryKm, summaryEn,
    compatKm, compatEn,
    incompatKm, incompatEn,
    adviceKm: advice.km,
    adviceEn: advice.en
  };
}

function populateZodiacSelect(selectEl, includePlaceholder, defaultVal) {
  const current = selectEl.value || defaultVal || "";
  selectEl.innerHTML = "";
  if (includePlaceholder) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = language === "km" ? "-- ជ្រើសរើសតារានិករ --" : "-- Select Zodiac Sign --";
    selectEl.appendChild(opt);
  }
  ZODIAC_SIGNS.forEach(sign => {
    const opt = document.createElement("option");
    opt.value = sign.id;
    opt.textContent = `${getSignLabel(sign)} • ${language === "km" ? sign.datesKm : sign.datesEn}`;
    selectEl.appendChild(opt);
  });
  if (current && ZODIAC_MAP[current]) selectEl.value = current;
  else if (!includePlaceholder) selectEl.value = ZODIAC_SIGNS[0].id;
}

function renderAllSelects() {
  populateZodiacSelect(document.getElementById("leftDetailsZodiac"), true);
  populateZodiacSelect(document.getElementById("rightDetailsZodiac"), true);
  populateZodiacSelect(document.getElementById("leftZodiacSelect"), false, "aries");
  populateZodiacSelect(document.getElementById("rightZodiacSelect"), false, "leo");
}

function renderZodiacMiniBadge(side) {
  const val = document.getElementById(side + "DetailsZodiac").value;
  const badge = document.getElementById(side + "DetailsZodiacBadge");
  if (!val || !ZODIAC_MAP[val]) {
    badge.classList.add("hidden");
    badge.textContent = "";
    return;
  }
  const s = ZODIAC_MAP[val];
  const icon = ELEMENT_ICONS[s.element];
  badge.classList.remove("hidden");
  badge.textContent = language === "km"
    ? `${s.symbol} តារានិករ ${s.km} • ${icon} ធាតុ${s.elementKm} (${s.datesKm})`
    : `${s.symbol} ${s.en} • ${icon} ${s.elementEn} (${s.datesEn})`;
}

function renderZodiacProfileCard(side) {
  const select = document.getElementById(side + "ZodiacSelect");
  const container = document.getElementById(side + "ZodiacProfile");
  const sign = ZODIAC_MAP[select.value] || ZODIAC_SIGNS[0];
  const groups = getSignGroups(sign.id);
  const elIcon = ELEMENT_ICONS[sign.element];
  const modLabel = MODALITY_LABELS[sign.modality][language];
  const elText = language === "km" ? `${elIcon} ធាតុ${sign.elementKm} • ${modLabel}` : `${elIcon} ${sign.elementEn} • ${modLabel}`;
  const dates = language === "km" ? sign.datesKm : sign.datesEn;
  const traits = language === "km" ? sign.traitsKm : sign.traitsEn;
  const compatTitle = language === "km" ? "✓ ត្រូវគ្នាជាមួយ (ចុចដើម្បីប្រៀបធៀប)៖" : "✓ Compatible with (click to compare):";
  const incompatTitle = language === "km" ? "✕ មិនត្រូវគ្នាជាមួយ (ចុចដើម្បីប្រៀបធៀប)៖" : "✕ Incompatible with (click to compare):";

  const otherSide = side === "left" ? "right" : "left";
  const compatChips = groups.compatible
    .map(g => `<button type="button" class="z-chip good" data-compare-side="${otherSide}" data-sign-id="${g.id}">${getSignShort(g)}</button>`)
    .join("");
  const incompatChips = groups.incompatible
    .map(g => `<button type="button" class="z-chip bad" data-compare-side="${otherSide}" data-sign-id="${g.id}">${getSignShort(g)}</button>`)
    .join("");

  container.innerHTML = `
    <div class="zodiac-profile-head">
      <div class="zodiac-emblem el-${sign.element}">${sign.symbol}</div>
      <div>
        <h3 class="zodiac-title">${language === "km" ? `${sign.km} (${sign.en})` : `${sign.en} (${sign.km})`}</h3>
        <p class="zodiac-meta">${dates} • ${elText}</p>
      </div>
    </div>
    <p class="zodiac-traits">${traits}</p>
    <div class="zodiac-chip-group">
      <span class="zodiac-chip-label good">${compatTitle}</span>
      <div class="zodiac-chips">${compatChips}</div>
    </div>
    <div class="zodiac-chip-group">
      <span class="zodiac-chip-label bad">${incompatTitle}</span>
      <div class="zodiac-chips">${incompatChips}</div>
    </div>
  `;

  container.querySelectorAll(".z-chip[data-sign-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetSide = btn.dataset.compareSide;
      document.getElementById(targetSide + "ZodiacSelect").value = btn.dataset.signId;
      renderZodiacProfileCard(targetSide);
      showZodiacComparison();
      document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

function renderZodiacExplorer() {
  const grid = document.getElementById("zodiacGrid");
  const detailBox = document.getElementById("zodiacDetailBox");

  grid.innerHTML = ZODIAC_SIGNS.map(sign => {
    const cat = getSignCategory(activeExplorerSign, sign.id);
    const match = evaluateZodiacMatch(activeExplorerSign, sign.id);
    const badgeClass = cat === "compatible" ? "good" : cat === "moderate" ? "mid" : "bad";
    const dimmed = activeExplorerFilter !== "all" && sign.id !== activeExplorerSign && cat !== activeExplorerFilter;
    const isSelf = sign.id === activeExplorerSign;
    const scoreBadge = isSelf
      ? (language === "km" ? "កំពុងមើល" : "Selected")
      : `${match.score}%`;

    return `
      <button type="button" class="zodiac-tile ${isSelf ? "active" : ""} ${dimmed ? "dimmed" : ""}" data-zsign="${sign.id}">
        <span class="zt-sym">${sign.symbol}</span>
        <span class="zt-name">${language === "km" ? sign.km : sign.en}</span>
        <span class="zt-date">${language === "km" ? sign.datesKm : sign.datesEn}</span>
        <span class="zt-score ${badgeClass}">${scoreBadge}</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".zodiac-tile").forEach(btn => {
    btn.addEventListener("click", () => {
      activeExplorerSign = btn.dataset.zsign;
      renderZodiacExplorer();
    });
  });

  const sign = ZODIAC_MAP[activeExplorerSign] || ZODIAC_SIGNS[0];
  const groups = getSignGroups(sign.id);
  const elIcon = ELEMENT_ICONS[sign.element];
  const modLabel = MODALITY_LABELS[sign.modality][language];
  const elLabel = language === "km" ? `${elIcon} ធាតុ${sign.elementKm} • ${modLabel}` : `${elIcon} ${sign.elementEn} • ${modLabel}`;
  const dates = language === "km" ? sign.datesKm : sign.datesEn;

  const chipHtml = (list, cls) => list
    .map(g => `<button type="button" class="z-chip ${cls}" data-explorer-compare="${g.id}" title="${language === "km" ? "ចុចដើម្បីប្រៀបធៀប" : "Click to compare"}">${getSignShort(g)}</button>`)
    .join("");

  detailBox.innerHTML = `
    <div class="zd-top">
      <div class="zd-title">
        <div class="zodiac-emblem el-${sign.element}">${sign.symbol}</div>
        <div>
          <h3 class="zodiac-title">${language === "km" ? `តារានិករ ${sign.km} (${sign.en})` : `${sign.en} (${sign.km})`}</h3>
          <p class="zodiac-meta">${dates} • ${elLabel}</p>
        </div>
      </div>
      <div class="zd-actions">
        <button type="button" class="zd-btn" id="setAsLeftBtn">${language === "km" ? "ដាក់ជាមនុស្សទី១" : "Set as Person 1"}</button>
        <button type="button" class="zd-btn" id="setAsRightBtn">${language === "km" ? "ដាក់ជាមនុស្សទី២" : "Set as Person 2"}</button>
      </div>
    </div>
    <p class="zodiac-traits">${language === "km" ? sign.traitsKm : sign.traitsEn}</p>
    <div class="zd-groups">
      <div class="zd-group good">
        <h4>${language === "km" ? "✓ តារានិករដែលត្រូវគ្នា" : "✓ Compatible Signs"}</h4>
        <div class="zodiac-chips">${chipHtml(groups.compatible, "good")}</div>
        <p>${language === "km" ? "មានធាតុដូចគ្នា ឬបំពេញគ្នា ធ្វើឱ្យយល់ចិត្ត និងសហការគ្នាល្អ។" : "Shared or complementary elements bring natural harmony and ease."}</p>
      </div>
      <div class="zd-group mid">
        <h4>${language === "km" ? "◐ តារានិករត្រូវគ្នាមធ្យម" : "◐ Moderate / Balance Needed"}</h4>
        <div class="zodiac-chips">${chipHtml(groups.moderate, "mid")}</div>
        <p>${language === "km" ? "មានចំណុចទាក់ទាញ តែទម្លាប់ខុសគ្នា ត្រូវការការអត់ធ្មត់ និងសម្របខ្លួន។" : "Magnetic or adjacent pairs that thrive only with patience and balance."}</p>
      </div>
      <div class="zd-group bad">
        <h4>${language === "km" ? "✕ តារានិករដែលមិនត្រូវគ្នា" : "✕ Incompatible Signs"}</h4>
        <div class="zodiac-chips">${chipHtml(groups.incompatible, "bad")}</div>
        <p>${language === "km" ? "ធាតុ និងទស្សនៈខុសគ្នាខ្លាំង ងាយប៉ះទង្គិច និងខ្វែងគំនិតគ្នា។" : "Clashing elements and approaches easily trigger friction and misunderstandings."}</p>
      </div>
    </div>
  `;

  document.getElementById("setAsLeftBtn").addEventListener("click", () => {
    document.getElementById("leftZodiacSelect").value = sign.id;
    renderZodiacProfileCard("left");
    showZodiacComparison();
    document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("setAsRightBtn").addEventListener("click", () => {
    document.getElementById("rightZodiacSelect").value = sign.id;
    renderZodiacProfileCard("right");
    showZodiacComparison();
    document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  detailBox.querySelectorAll("[data-explorer-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("leftZodiacSelect").value = sign.id;
      document.getElementById("rightZodiacSelect").value = btn.dataset.explorerCompare;
      renderZodiacProfileCard("left");
      renderZodiacProfileCard("right");
      showZodiacComparison();
      document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

function renderCompatibilityCardHtml(match, headerNote = "") {
  const aLabel = `${getSignShort(match.a)} ${ELEMENT_ICONS[match.a.element]}`;
  const bLabel = `${getSignShort(match.b)} ${ELEMENT_ICONS[match.b.element]}`;
  const badgeText = language === "km" ? match.labelKm : match.labelEn;
  const summary = language === "km" ? match.summaryKm : match.summaryEn;
  const compatTitle = language === "km" ? "✓ ភាពត្រូវគ្នា និងចំណុចខ្លាំង" : "✓ Compatibility & Strengths";
  const incompatTitle = language === "km" ? "✕ ភាពមិនត្រូវគ្នា និងចំណុចប្រឈម" : "✕ Incompatibility & Friction";
  const adviceTitle = language === "km" ? "✦ គន្លឹះសម្របសម្រួលទំនាក់ទំនង" : "✦ Harmony Advice";
  const compatBody = language === "km" ? match.compatKm : match.compatEn;
  const incompatBody = language === "km" ? match.incompatKm : match.incompatEn;
  const adviceBody = language === "km" ? match.adviceKm : match.adviceEn;
  const noteHtml = headerNote ? `<p class="compat-summary" style="margin-bottom:12px;font-weight:700;color:#17396f">${headerNote}</p>` : "";

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - match.score / 100);

  return `
    ${noteHtml}
    <div class="compat-header">
      <div class="compat-pair">
        <span class="compat-sign-pill">${aLabel}</span>
        <span class="compat-vs">×</span>
        <span class="compat-sign-pill">${bLabel}</span>
      </div>
      <div class="compat-score-wrap">
        <div class="score-ring ${match.level}" aria-label="${match.score}%">
          <svg viewBox="0 0 54 54">
            <circle class="ring-bg" cx="27" cy="27" r="${radius}"></circle>
            <circle class="ring-fg" cx="27" cy="27" r="${radius}" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
          </svg>
          <span class="score-ring-text">${match.score}%</span>
        </div>
        <span class="compat-badge ${match.level}">${badgeText}</span>
      </div>
    </div>
    <div class="compat-bar-bg"><div class="compat-bar-fill ${match.level}" style="width:${match.score}%"></div></div>
    <p class="compat-summary">${summary}</p>
    <div class="compat-columns">
      <div class="compat-box good">
        <h4>${compatTitle}</h4>
        <p>${compatBody}</p>
      </div>
      <div class="compat-box bad">
        <h4>${incompatTitle}</h4>
        <p>${incompatBody}</p>
      </div>
    </div>
    <div class="compat-advice">
      <h4>${adviceTitle}</h4>
      <p>${adviceBody}</p>
    </div>
    <div class="compat-submetrics">
      <div class="submetric"><span>${language === "km" ? "អារម្មណ៍ និងចិត្ត" : "Emotional Bond"}</span><strong>${match.emotion}%</strong></div>
      <div class="submetric"><span>${language === "km" ? "ការទំនាក់ទំនង" : "Communication"}</span><strong>${match.comm}%</strong></div>
      <div class="submetric"><span>${language === "km" ? "ទស្សនៈជីវិត" : "Life Values"}</span><strong>${match.values}%</strong></div>
    </div>
  `;
}

function showZodiacComparison() {
  const idA = document.getElementById("leftZodiacSelect").value;
  const idB = document.getElementById("rightZodiacSelect").value;
  if (!idA || !idB) return;
  const match = evaluateZodiacMatch(idA, idB);
  const result = document.getElementById("result");
  result.classList.add("rich");
  result.innerHTML = renderCompatibilityCardHtml(match);
  result.classList.remove("hidden");
  lastResultState = { mode: "zodiac", idA, idB };
}

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-km][data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll(".lang-en,.lang-km").forEach(el => el.classList.remove("active"));
  document.querySelector(lang === "en" ? ".lang-en" : ".lang-km").classList.add("active");
  document.querySelectorAll("input[placeholder]").forEach(el => {
    if (el.id.includes("Name")) el.placeholder = lang === "km" ? "បញ្ចូលឈ្មោះ / Enter name" : "Enter name";
  });
  updateClock();
  renderAllSelects();
  renderZodiacMiniBadge("left");
  renderZodiacMiniBadge("right");
  renderZodiacProfileCard("left");
  renderZodiacProfileCard("right");
  renderZodiacExplorer();
  if (lastResultState && !document.getElementById("result").classList.contains("hidden")) {
    if (lastResultState.mode === "zodiac") {
      showZodiacComparison();
    } else if (lastResultState.mode === "details") {
      renderDetailsResult();
    }
  }
}

document.getElementById("langToggle").addEventListener("click", () => setLanguage(language === "km" ? "en" : "km"));

function updateClock() {
  const now = new Date();
  const locale = language === "km" ? "km-KH" : "en-US";
  document.getElementById("dateTime").textContent = new Intl.DateTimeFormat(locale, {
    weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).format(now);
}
updateClock();
setInterval(updateClock, 1000);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => document.querySelector(".nav-links").classList.remove("open")));

function switchMode(mode) {
  activeMode = mode;
  document.querySelectorAll(".tab").forEach(t => {
    const isActive = t.dataset.mode === mode;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  document.getElementById("detailsPanel").classList.toggle("hidden", mode !== "details");
  document.getElementById("zodiacPanel").classList.toggle("hidden", mode !== "zodiac");
  document.getElementById("palmPanel").classList.toggle("hidden", mode !== "palm");
  document.getElementById("zodiacExplorer").classList.toggle("hidden", mode !== "zodiac");

  const result = document.getElementById("result");
  if (mode === "zodiac") {
    showZodiacComparison();
  } else {
    result.classList.add("hidden");
    result.classList.remove("rich");
    lastResultState = null;
  }
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => switchMode(tab.dataset.mode));
});

document.getElementById("navZodiac").addEventListener("click", e => {
  e.preventDefault();
  switchMode("zodiac");
  document.getElementById("matching").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("navScanner").addEventListener("click", e => {
  e.preventDefault();
  switchMode("palm");
  document.getElementById("matching").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("swapZodiacBtn").addEventListener("click", () => {
  const leftSel = document.getElementById("leftZodiacSelect");
  const rightSel = document.getElementById("rightZodiacSelect");
  const temp = leftSel.value;
  leftSel.value = rightSel.value;
  rightSel.value = temp;
  renderZodiacProfileCard("left");
  renderZodiacProfileCard("right");
  showZodiacComparison();
});

document.getElementById("randomZodiacBtn").addEventListener("click", () => {
  const i = Math.floor(Math.random() * ZODIAC_SIGNS.length);
  let j = Math.floor(Math.random() * ZODIAC_SIGNS.length);
  if (j === i) j = (i + 3) % ZODIAC_SIGNS.length;
  document.getElementById("leftZodiacSelect").value = ZODIAC_SIGNS[i].id;
  document.getElementById("rightZodiacSelect").value = ZODIAC_SIGNS[j].id;
  renderZodiacProfileCard("left");
  renderZodiacProfileCard("right");
  showZodiacComparison();
});

document.querySelectorAll("#explorerFilters .filter-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#explorerFilters .filter-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    activeExplorerFilter = pill.dataset.filter;
    renderZodiacExplorer();
  });
});

["left", "right"].forEach(side => {
  const dateInput = document.getElementById(side + "Date");
  const detailsSelect = document.getElementById(side + "DetailsZodiac");
  const zodiacSelect = document.getElementById(side + "ZodiacSelect");

  const syncToZodiacTab = signId => {
    if (!signId || !ZODIAC_MAP[signId]) return;
    zodiacSelect.value = signId;
    renderZodiacProfileCard(side);
  };

  dateInput.addEventListener("change", () => {
    const detected = getZodiacFromDate(dateInput.value);
    if (detected) {
      detailsSelect.value = detected;
      renderZodiacMiniBadge(side);
      syncToZodiacTab(detected);
    }
  });

  detailsSelect.addEventListener("change", () => {
    renderZodiacMiniBadge(side);
    syncToZodiacTab(detailsSelect.value);
  });

  zodiacSelect.addEventListener("change", () => {
    renderZodiacProfileCard(side);
    showZodiacComparison();
  });
});

document.querySelectorAll(".scan-button").forEach(button => {
  button.addEventListener("click", () => {
    const side = button.dataset.scan;
    const scanner = document.getElementById(side + "Scanner");
    const status = document.getElementById(side + "Status");
    if (scanner.classList.contains("scanning")) return;
    scanner.classList.add("scanning");
    button.disabled = true;
    button.textContent = language === "km" ? "កំពុងស្កេន..." : "Scanning...";
    status.textContent = language === "km" ? "កំពុងដំណើរការសាកល្បង..." : "Running demo scan...";
    setTimeout(() => {
      scanner.classList.remove("scanning");
      button.disabled = false;
      button.textContent = language === "km" ? "ស្កេនម្តងទៀត" : "Scan Again";
      status.textContent = language === "km" ? "✓ ស្កេនសាកល្បងបានបញ្ចប់" : "✓ Demo scan completed";
      status.classList.add("done");
    }, 2200);
  });
});

function renderDetailsResult() {
  const result = document.getElementById("result");
  const left = document.getElementById("leftName").value.trim();
  const right = document.getElementById("rightName").value.trim();
  const checked = document.getElementById("leftConfirm").checked && document.getElementById("rightConfirm").checked;
  const zLeft = document.getElementById("leftDetailsZodiac").value;
  const zRight = document.getElementById("rightDetailsZodiac").value;

  if (!(left && right && checked)) {
    result.classList.remove("rich");
    result.textContent = language === "km"
      ? "សូមបញ្ចូលឈ្មោះទាំងពីរ និងធីកការបញ្ជាក់ព័ត៌មាន។"
      : "Enter both names and confirm the information.";
    result.classList.remove("hidden");
    lastResultState = { mode: "details" };
    return;
  }

  if (zLeft && zRight) {
    const match = evaluateZodiacMatch(zLeft, zRight);
    const safeLeft = escapeHtml(left);
    const safeRight = escapeHtml(right);
    const note = language === "km"
      ? `✓ ព័ត៌មានរបស់ ${safeLeft} និង ${safeRight} បានបញ្ជាក់រួចរាល់ — ខាងក្រោមនេះជាលទ្ធផលភាពត្រូវគ្នាតាមតារានិករ៖`
      : `✓ Profiles for ${safeLeft} & ${safeRight} confirmed — here is their 12-zodiac compatibility breakdown:`;
    result.classList.add("rich");
    result.innerHTML = renderCompatibilityCardHtml(match, note);
  } else {
    result.classList.remove("rich");
    result.textContent = language === "km"
      ? "ព័ត៌មានទាំងពីរបានបញ្ចូល និងបញ្ជាក់រួចរាល់។ (សូមបញ្ចូលថ្ងៃកំណើត ឬជ្រើសរើសតារានិករដើម្បីមើលភាពត្រូវគ្នា)"
      : "Both profiles have been entered and confirmed. (Add birth dates or select zodiac signs to view compatibility)";
  }
  result.classList.remove("hidden");
  lastResultState = { mode: "details" };
}

document.getElementById("matchBtn").addEventListener("click", () => {
  const result = document.getElementById("result");
  if (activeMode === "palm") {
    result.classList.remove("rich");
    const done = ["left", "right"].every(side => document.getElementById(side + "Status").classList.contains("done"));
    result.textContent = done
      ? (language === "km" ? "ការស្កេនសាកល្បងទាំងពីរបានបញ្ចប់។ មិនមានការគណនាភាពត្រូវគ្នាពិតប្រាកដទេ។" : "Both demo scans are complete. No real matching calculation was performed.")
      : (language === "km" ? "សូមស្កេនផ្នែកទាំងពីរជាមុនសិន។" : "Please complete both demo scans first.");
    result.classList.remove("hidden");
    lastResultState = { mode: "palm" };
  } else if (activeMode === "zodiac") {
    showZodiacComparison();
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    renderDetailsResult();
  }
});

document.getElementById("resetBtn").addEventListener("click", () => {
  document.querySelectorAll("input").forEach(input => {
    if (input.type === "checkbox") input.checked = false;
    else input.value = "";
  });
  ["left", "right"].forEach(side => {
    document.getElementById(side + "Scanner").classList.remove("scanning");
    const status = document.getElementById(side + "Status");
    status.classList.remove("done");
    status.textContent = language === "km" ? "មិនទាន់បានស្កេន" : "Not scanned yet";
    const button = document.querySelector(`[data-scan="${side}"]`);
    button.disabled = false;
    button.textContent = language === "km" ? "ចាប់ផ្តើមស្កេន" : "Start Scan";
    document.getElementById(side + "DetailsZodiac").value = "";
    renderZodiacMiniBadge(side);
  });
  document.getElementById("leftZodiacSelect").value = "aries";
  document.getElementById("rightZodiacSelect").value = "leo";
  renderZodiacProfileCard("left");
  renderZodiacProfileCard("right");
  activeExplorerFilter = "all";
  document.querySelectorAll("#explorerFilters .filter-pill").forEach(p => {
    p.classList.toggle("active", p.dataset.filter === "all");
  });
  renderZodiacExplorer();
  const result = document.getElementById("result");
  result.classList.add("hidden");
  result.classList.remove("rich");
  lastResultState = null;
  if (activeMode === "zodiac") showZodiacComparison();
});

// Local palm image upload and preview. Images stay in this browser session only.
["left", "right"].forEach(side => {
  const picker = document.getElementById(side + "Upload");
  picker.addEventListener("change", () => {
    const file = picker.files && picker.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert(language === "km" ? "សូមជ្រើសរើសឯកសាររូបភាព។" : "Please choose an image file.");
      picker.value = "";
      return;
    }
    const preview = document.getElementById(side + "Preview");
    const scanner = document.getElementById(side + "Scanner");
    const name = document.getElementById(side + "UploadName");
    const reader = new FileReader();
    reader.onload = event => {
      preview.src = event.target.result;
      scanner.classList.add("has-image");
      name.textContent = file.name;
      const status = document.getElementById(side + "Status");
      status.classList.remove("done");
      status.textContent = language === "km" ? "បានបញ្ចូលរូបភាពរួចរាល់" : "Image uploaded successfully";
    };
    reader.readAsDataURL(file);
  });
});

// Initialize zodiac UI
renderAllSelects();
renderZodiacProfileCard("left");
renderZodiacProfileCard("right");
renderZodiacExplorer();
