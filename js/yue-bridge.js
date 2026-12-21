(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.YueBridge = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const INITIAL = {
    k: { jyut: "g", word: "家", ping: "gaa1", note: "Unaspirated k, as in 家 gaa1." },
    kh: { jyut: "k", word: "卡", ping: "kaa1", note: "Aspirated k, as in 卡 kaa1." },
    ng: { jyut: "ng", word: "牙", ping: "ngaa4", note: "ng at the start, as in 牙 ngaa4. Some speakers drop it." },
    c: { jyut: "z", word: "汁", ping: "zap1", note: "Approximate. 汁 zap1 is closer than English j." },
    ch: { jyut: "c", word: "茶", ping: "caa4", note: "Aspirated, as in 茶 caa4." },
    s: { jyut: "s", word: "三", ping: "saam1", note: "s, as in 三 saam1." },
    y: { jyut: "j", word: "也", ping: "jaa5", note: "y, as in 也 jaa5." },
    d: { jyut: "", word: "", ping: "", note: "No Cantonese match. Cantonese d is unaspirated t, which belongs to ต." },
    t: { jyut: "d", word: "打", ping: "daa2", note: "Unaspirated t, as in 打 daa2." },
    th: { jyut: "t", word: "他", ping: "taa1", note: "Aspirated t, as in 他 taa1." },
    n: { jyut: "n", word: "那", ping: "naa5", note: "n, as in 那 naa5. Some speakers say l." },
    b: { jyut: "", word: "", ping: "", note: "No Cantonese match. Cantonese b is unaspirated p, which belongs to ป." },
    p: { jyut: "b", word: "巴", ping: "baa1", note: "Unaspirated p, as in 巴 baa1." },
    ph: { jyut: "p", word: "怕", ping: "paa3", note: "Aspirated p, as in 怕 paa3." },
    f: { jyut: "f", word: "花", ping: "faa1", note: "f, as in 花 faa1." },
    m: { jyut: "m", word: "媽", ping: "maa1", note: "m, as in 媽 maa1." },
    r: { jyut: "", word: "", ping: "", note: "No Cantonese match. Do not borrow l from 啦 laa1." },
    l: { jyut: "l", word: "啦", ping: "laa1", note: "l, as in 啦 laa1." },
    w: { jyut: "w", word: "話", ping: "waa6", note: "w, as in 話 waa6." },
    h: { jyut: "h", word: "蝦", ping: "haa1", note: "h, as in 蝦 haa1." },
    q: { jyut: "", word: "亞", ping: "aa3", note: "Partial. 亞 aa3 has no initial. Thai อ is a catch in the throat." }
  };

  const NAME_ROMAN = {
    "ก": "ko kai", "ข": "kho khai", "ฃ": "kho khuat", "ค": "kho khwai", "ฅ": "kho khon",
    "ฆ": "kho ra-khang", "ง": "ngo ngu", "จ": "cho chan", "ฉ": "cho ching", "ช": "cho chang",
    "ซ": "so so", "ฌ": "cho choe", "ญ": "yo ying", "ฎ": "do cha-da", "ฏ": "to pa-tak",
    "ฐ": "tho than", "ฑ": "tho montho", "ฒ": "tho phu-thao", "ณ": "no nen", "ด": "do dek",
    "ต": "to tao", "ถ": "tho thung", "ท": "tho thahan", "ธ": "tho thong", "น": "no nu",
    "บ": "bo baimai", "ป": "po pla", "ผ": "pho phueng", "ฝ": "fo fa", "พ": "pho phan",
    "ฟ": "fo fan", "ภ": "pho sam-phao", "ม": "mo ma", "ย": "yo yak", "ร": "ro ruea",
    "ล": "lo ling", "ว": "wo waen", "ศ": "so sala", "ษ": "so rue-si", "ส": "so suea",
    "ห": "ho hip", "ฬ": "lo chu-la", "อ": "o ang", "ฮ": "ho nok-huk"
  };

  const TONES = [
    {
      id: "mid",
      en: "Mid",
      th: "สามัญ",
      roman: "aa",
      chao: "33",
      mark: "no mark, live syllable, mid or low class",
      yueWord: "試",
      yuePing: "si3",
      yueTone: "3 陰去, mid level",
      example: "กา gaa crow"
    },
    {
      id: "low",
      en: "Low",
      th: "เอก",
      roman: "àa",
      chao: "21",
      mark: "ไม้เอก on mid or high class; dead syllable, mid or high class",
      yueWord: "時",
      yuePing: "si4",
      yueTone: "4 陽平, low falling",
      example: "ข่า khàa galangal"
    },
    {
      id: "falling",
      en: "Falling",
      th: "โท",
      roman: "âa",
      chao: "41",
      mark: "ไม้โท on mid or high class; ไม้เอก on low class",
      yueWord: "詩",
      yuePing: "si1",
      yueTone: "nearest high start; Hong Kong 1 is often high level",
      example: "ป้า bpâa aunt"
    },
    {
      id: "high",
      en: "High",
      th: "ตรี",
      roman: "áa",
      chao: "45",
      mark: "ไม้ตรี on mid class; ไม้โท on low class",
      yueWord: "詩",
      yuePing: "si1",
      yueTone: "1 陰平, high",
      example: "ม้า máa horse"
    },
    {
      id: "rising",
      en: "Rising",
      th: "จัตวา",
      roman: "ǎa",
      chao: "214",
      mark: "ไม้จัตวา on mid class; live syllable, high class, no mark",
      yueWord: "史",
      yuePing: "si2",
      yueTone: "2 陰上, rising",
      example: "ขา khǎa leg"
    }
  ];

  const WORD = {
    "ก|mid": { gloss: "crow", yue: "家", ping: "gaa1" },
    "ข|rising": { gloss: "leg", yue: "卡", ping: "kaa1" },
    "ข|low": { gloss: "galangal" },
    "ข|falling": { gloss: "I, servant" },
    "ค|mid": { gloss: "to be stuck", yue: "卡", ping: "kaa1" },
    "ค|falling": { gloss: "value" },
    "ค|high": { gloss: "to trade" },
    "ฆ|falling": { gloss: "to kill" },
    "ง|mid": { gloss: "sesame", yue: "牙", ping: "ngaa4" },
    "จ|low": { gloss: "sergeant" },
    "จ|falling": { gloss: "emphatic particle" },
    "ช|mid": { gloss: "tea", yue: "茶", ping: "caa4" },
    "ช|high": { gloss: "slow" },
    "ด|low": { gloss: "to scold" },
    "ต|mid": { gloss: "eye", yue: "打", ping: "daa2" },
    "ท|mid": { gloss: "to apply", yue: "他", ping: "taa1" },
    "ท|falling": { gloss: "pier, manner" },
    "ท|high": { gloss: "to challenge" },
    "น|mid": { gloss: "rice field", yue: "那", ping: "naa5" },
    "น|falling": { gloss: "น่า, likely" },
    "น|high": { gloss: "aunt, uncle" },
    "บ|low": { gloss: "shoulder" },
    "บ|falling": { gloss: "crazy" },
    "ป|mid": { gloss: "to throw", yue: "巴", ping: "baa1" },
    "ป|low": { gloss: "forest" },
    "ป|falling": { gloss: "aunt" },
    "ผ|low": { gloss: "to split" },
    "ผ|falling": { gloss: "cloth", yue: "怕", ping: "paa3" },
    "ฝ|rising": { gloss: "lid", yue: "花", ping: "faa1" },
    "ฝ|low": { gloss: "palm, sole" },
    "ฝ|falling": { gloss: "ฝ้า, cloudy spot" },
    "พ|mid": { gloss: "to take along", yue: "怕", ping: "paa3" },
    "ฟ|high": { gloss: "sky", yue: "花", ping: "faa1" },
    "ม|mid": { gloss: "to come", yue: "媽", ping: "maa1" },
    "ม|high": { gloss: "horse", yue: "馬", ping: "maa5" },
    "ย|mid": { gloss: "medicine", yue: "也", ping: "jaa5" },
    "ย|falling": { gloss: "grandmother" },
    "ล|mid": { gloss: "to leave", yue: "啦", ping: "laa1" },
    "ล|falling": { gloss: "to hunt" },
    "ล|high": { gloss: "tired" },
    "ว|falling": { gloss: "that, to say", yue: "話", ping: "waa6" },
    "ห|rising": { gloss: "to look for", yue: "蝦", ping: "haa1" },
    "ห|falling": { gloss: "five" },
    "อ|mid": { gloss: "uncle, aunt", yue: "亞", ping: "aa3" },
    "อ|falling": { gloss: "to open the mouth" },
    "ฮ|mid": { gloss: "to laugh", yue: "蝦", ping: "haa1" }
  };

  const NUMERALS = [
    { th: "สาม", roman: "sǎam", gloss: "three", yue: "三", ping: "saam1" },
    { th: "สี่", roman: "sìi", gloss: "four", yue: "四", ping: "sei3" },
    { th: "เจ็ด", roman: "jèt", gloss: "seven", yue: "七", ping: "cat1" },
    { th: "แปด", roman: "bpàet", gloss: "eight", yue: "八", ping: "baat3" },
    { th: "เก้า", roman: "gâo", gloss: "nine", yue: "九", ping: "gau2" },
    { th: "สิบ", roman: "sìp", gloss: "ten", yue: "十", ping: "sap6" }
  ];

  function markFor(cls, tone) {
    if (cls === "mid") {
      return { mid: "none", low: "ek", falling: "tho", high: "tri", rising: "cattawa" }[tone] || null;
    }
    if (cls === "high") {
      return { rising: "none", low: "ek", falling: "tho" }[tone] || null;
    }
    return { mid: "none", falling: "ek", high: "tho" }[tone] || null;
  }

  return {
    INITIAL: INITIAL,
    NAME_ROMAN: NAME_ROMAN,
    TONES: TONES,
    WORD: WORD,
    NUMERALS: NUMERALS,
    markFor: markFor
  };
});
