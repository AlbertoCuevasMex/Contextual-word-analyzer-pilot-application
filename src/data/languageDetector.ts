import { LanguageDetection } from "../types";

const STOP_WORDS: Record<string, { langNameEn: string; langNameEs: string; code: string; flag: string; words: string[] }> = {
  de: {
    langNameEn: "German",
    langNameEs: "Alemán",
    code: "de",
    flag: "🇩🇪",
    words: [
      "der", "die", "das", "und", "ist", "in", "zu", "den", "dem", "ein", "eine", "als", "er", "sie", "es", "nicht",
      "mit", "auf", "von", "wie", "an", "sich", "nur", "einem", "eines", "morgens", "bett", "aus"
    ]
  },
  fr: {
    langNameEn: "French",
    langNameEs: "Francés",
    code: "fr",
    flag: "🇫🇷",
    words: [
      "le", "la", "les", "et", "est", "dans", "un", "une", "je", "me", "suis", "il", "qui", "que", "de", "se", "ne",
      "pas", "pour", "en", "ce", "ses", "mes", "mais", "ou", "aux", "parfois", "bougie", "temps"
    ]
  },
  it: {
    langNameEn: "Italian",
    langNameEs: "Italiano",
    code: "it",
    flag: "🇮🇹",
    words: [
      "il", "la", "i", "e", "è", "in", "un", "una", "di", "del", "da", "con", "per", "su", "tra", "fra", "gli", "loro",
      "stazione", "treno", "molti", "sono", "diretti", "mentre", "si", "alla", "altri", "questi"
    ]
  },
  es: {
    langNameEn: "Spanish",
    langNameEs: "Español",
    code: "es",
    flag: "🇪🇸",
    words: [
      "el", "la", "los", "las", "y", "es", "en", "un", "una", "de", "del", "por", "para", "con", "que", "su", "lo",
      "pero", "como", "sus", "muchos", "años", "más", "al", "frente", "padre", "era", "esta", "este"
    ]
  },
  en: {
    langNameEn: "English",
    langNameEs: "Inglés",
    code: "en",
    flag: "🇺🇸",
    words: [
      "the", "and", "of", "to", "a", "in", "is", "that", "it", "he", "was", "for", "on", "are", "as", "with", "his",
      "they", "i", "at", "be", "this", "have", "from", "or", "one", "had", "by"
    ]
  }
};

export function detectLanguageOffline(text: string): LanguageDetection {
  if (!text || typeof text !== "string") {
    return {
      languageNameEn: "German",
      languageNameEs: "Alemán",
      languageCode: "de",
      flagEmoji: "🇩🇪"
    };
  }

  const cleanWords = text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const counts: Record<string, number> = { de: 0, fr: 0, it: 0, es: 0, en: 0 };

  for (const word of cleanWords) {
    for (const [code, langObj] of Object.entries(STOP_WORDS)) {
      if (langObj.words.includes(word)) {
        counts[code]++;
      }
    }
  }

  // Find the language with the highest match count
  let maxCode = "de"; // default fallback is German
  let maxVal = -1;

  for (const [code, score] of Object.entries(counts)) {
    if (score > maxVal) {
      maxVal = score;
      maxCode = code;
    }
  }

  // If no stop-words found at all, fallback to English or German depending on some character properties, or the default.
  if (maxVal === 0) {
    // Check characters like ß, ä, ö, ü for German
    if (/[äöüßÄÖÜ]/i.test(text)) {
      maxCode = "de";
    } else if (/[áéíóúñ¿¡]/i.test(text)) {
      maxCode = "es";
    } else if (/[àèìòùéó]/i.test(text)) {
      // Italian vs French, let's say French as it's common or check ç, ê, ï, etc.
      if (/[çœâêîôûëïüÿÀÆÇÉÈŒ]/i.test(text)) {
        maxCode = "fr";
      } else {
        maxCode = "it";
      }
    } else {
      maxCode = "en";
    }
  }

  const result = STOP_WORDS[maxCode] || STOP_WORDS.de;
  return {
    languageNameEn: result.langNameEn,
    languageNameEs: result.langNameEs,
    languageCode: result.code,
    flagEmoji: result.flag
  };
}
