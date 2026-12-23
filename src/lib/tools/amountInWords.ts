export type WordsLanguage = "en" | "hi" | "mr";

const EN_ONES =
  "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen".split(
    " ",
  );
const EN_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

// Hindi and Marathi numbers up to 99 are irregular, so each one is listed.
const HI =
  "शून्य एक दो तीन चार पांच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौंतालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरेपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उनासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सतासी अठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे".split(
    " ",
  );
const MR =
  "शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहेतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एक्काहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंच्याहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्क्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्क्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्व्याण्णव".split(
    " ",
  );

const UNITS: Record<WordsLanguage, { crore: string; lakh: string; thousand: string }> = {
  en: { crore: "Crore", lakh: "Lakh", thousand: "Thousand" },
  hi: { crore: "करोड़", lakh: "लाख", thousand: "हज़ार" },
  mr: { crore: "कोटी", lakh: "लाख", thousand: "हजार" },
};

function belowHundred(n: number, lang: WordsLanguage): string {
  if (lang === "hi") return HI[n];
  if (lang === "mr") return MR[n];
  if (n < 20) return EN_ONES[n];
  const ones = n % 10;
  return EN_TENS[Math.floor(n / 10)] + (ones ? `-${EN_ONES[ones]}` : "");
}

function belowThousand(n: number, lang: WordsLanguage): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundreds) {
    if (lang === "en") parts.push(`${EN_ONES[hundreds]} Hundred`);
    else if (lang === "hi") parts.push(`${HI[hundreds]} सौ`);
    else parts.push(`${MR[hundreds]}शे`);
  }
  if (rest) parts.push(belowHundred(rest, lang));
  return parts.join(" ");
}

export function numberToWords(value: number, lang: WordsLanguage): string {
  if (value === 0) return belowHundred(0, lang);
  if (lang === "mr" && value === 100) return "शंभर";
  const units = UNITS[lang];
  const crore = Math.floor(value / 1e7);
  const lakh = Math.floor((value % 1e7) / 1e5);
  const thousand = Math.floor((value % 1e5) / 1e3);
  const rest = value % 1000;
  const parts: string[] = [];
  if (crore) parts.push(`${numberToWords(crore, lang)} ${units.crore}`);
  if (lakh) parts.push(`${belowHundred(lakh, lang)} ${units.lakh}`);
  if (thousand) parts.push(`${belowHundred(thousand, lang)} ${units.thousand}`);
  if (rest) parts.push(belowThousand(rest, lang));
  return parts.join(" ");
}

/** Largest amount supported: 99,99,99,99,999 rupees (below ten thousand crore). */
export const MAX_WORDS_PAISE = 99999999999 * 100 + 99;

export function amountInWords(paise: number, lang: WordsLanguage): string {
  const rupees = Math.floor(paise / 100);
  const p = paise % 100;
  const rupeeWords = numberToWords(rupees, lang);

  if (lang === "en") {
    const main = `Rupees ${rupeeWords}`;
    return p ? `${main} and ${belowHundred(p, lang)} Paise Only` : `${main} Only`;
  }
  if (lang === "hi") {
    const main = `${rupeeWords} ${rupees === 1 ? "रुपया" : "रुपये"}`;
    return p ? `${main} और ${belowHundred(p, lang)} ${p === 1 ? "पैसा" : "पैसे"} मात्र` : `${main} मात्र`;
  }
  const main = `${rupeeWords} ${rupees === 1 ? "रुपया" : "रुपये"}`;
  return p ? `${main} आणि ${belowHundred(p, lang)} ${p === 1 ? "पैसा" : "पैसे"} फक्त` : `${main} फक्त`;
}
