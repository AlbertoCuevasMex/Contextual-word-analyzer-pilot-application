import { LanguageDetection, WordAnalysis } from "../types";
import { detectLanguageOffline } from "./languageDetector";
import { analyzeWordOffline } from "./nlpPipeline";

// Server-side in-memory translation cache to optimize speed and avoid rate limits
const translationCache = new Map<string, string>();

/**
 * Maps standard language names to their 2-letter ISO codes
 */
export function getLanguageCode(langName: string): string {
  const norm = langName.toLowerCase();
  if (norm.includes("germ") || norm === "de") return "de";
  if (norm.includes("fren") || norm === "fr") return "fr";
  if (norm.includes("ital") || norm === "it") return "it";
  if (norm.includes("span") || norm === "es") return "es";
  if (norm.includes("eng") || norm === "en") return "en";
  return "de"; // default fallback
}

/**
 * Translates a single piece of text using the traditional gtx Google Translate API (No AI, No Keys, No Limits)
 */
export async function translateTextTraditional(
  text: string,
  fromLang: string,
  toLang: string
): Promise<string> {
  const cleanText = text.trim();
  if (!cleanText) return "";

  const fromCode = getLanguageCode(fromLang);
  const toCode = getLanguageCode(toLang);

  if (fromCode === toCode) return text;

  const cacheKey = `${fromCode}:${toCode}:${cleanText.toLowerCase()}`;
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromCode}&tl=${toCode}&dt=t&q=${encodeURIComponent(cleanText)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Traditional Translation HTTP Error: ${res.status}`);
    
    const data = await res.json();
    let result = "";
    if (Array.isArray(data) && Array.isArray(data[0])) {
      result = data[0]
        .map((item: any) => (item && item[0] ? item[0] : ""))
        .join("")
        .trim();
    }

    if (result) {
      translationCache.set(cacheKey, result);
      return result;
    }
    return text;
  } catch (err) {
    console.error(`[TraditionalTranslator] Error translating "${cleanText}":`, err);
    return text;
  }
}

/**
 * Detect language of any text paragraph using the traditional gtx API
 */
export async function detectLanguageTraditional(text: string): Promise<LanguageDetection> {
  if (!text || typeof text !== "string" || text.trim() === "") {
    return detectLanguageOffline(text);
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(text.slice(0, 300))}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Traditional Detection HTTP Error: ${res.status}`);

    const data = await res.json();
    const detectedCode = data[2] || "de";

    const codesMap: Record<string, { en: string; es: string; flag: string }> = {
      de: { en: "German", es: "Alemán", flag: "🇩🇪" },
      fr: { en: "French", es: "Francés", flag: "🇫🇷" },
      it: { en: "Italian", es: "Italiano", flag: "🇮🇹" },
      es: { en: "Spanish", es: "Español", flag: "🇪🇸" },
      en: { en: "English", es: "Inglés", flag: "🇺🇸" }
    };

    const mapped = codesMap[detectedCode] || codesMap.de;
    return {
      languageNameEn: mapped.en,
      languageNameEs: mapped.es,
      languageCode: detectedCode,
      flagEmoji: mapped.flag
    };
  } catch (err) {
    console.error("[TraditionalTranslator] Language detection failed, falling back to offline:", err);
    return detectLanguageOffline(text);
  }
}

/**
 * Translates a list of words in parallel with in-memory caching and intelligent chunking
 */
export async function translateWordsBatch(
  words: string[],
  fromLang: string,
  toLang: string
): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  if (words.length === 0) return results;

  const uniqueCleanWords = Array.from(new Set(words.map(w => w.trim()).filter(Boolean)));
  
  // Identify which words are already cached or don't need translation (e.g. self-translations)
  const fromCode = getLanguageCode(fromLang);
  const toCode = getLanguageCode(toLang);
  const wordsToFetch: string[] = [];

  for (const word of uniqueCleanWords) {
    const cacheKey = `${fromCode}:${toCode}:${word.toLowerCase()}`;
    if (fromCode === toCode) {
      results[word.toLowerCase()] = word;
    } else if (translationCache.has(cacheKey)) {
      results[word.toLowerCase()] = translationCache.get(cacheKey)!;
    } else {
      wordsToFetch.push(word);
    }
  }

  if (wordsToFetch.length === 0) {
    return results;
  }

  // To be super safe and avoid rate limiting, we can query in chunks of 5
  const chunkSize = 5;
  for (let i = 0; i < wordsToFetch.length; i += chunkSize) {
    const chunk = wordsToFetch.slice(i, i + chunkSize);
    const promises = chunk.map(async (word) => {
      const trans = await translateTextTraditional(word, fromLang, toLang);
      results[word.toLowerCase()] = trans;
    });
    await Promise.all(promises);
  }

  return results;
}

/**
 * Fetches synonyms and antonyms for any word by translating to English,
 * finding synonyms/antonyms via Datamuse API, and translating them back.
 */
export async function getSynonymsAndAntonyms(
  word: string,
  sourceLanguage: string,
  offlineSynonyms: string[],
  offlineAntonyms: string[]
): Promise<{ synonyms: string[]; antonyms: string[] }> {
  const fromCode = getLanguageCode(sourceLanguage);
  
  try {
    // 1. Get English translation of the word
    const engWord = fromCode === "en" 
      ? word 
      : await translateTextTraditional(word, sourceLanguage, "English");
    
    if (!engWord || (engWord.toLowerCase() === word.toLowerCase() && fromCode !== "en")) {
      return { 
        synonyms: offlineSynonyms.length > 0 ? offlineSynonyms : [], 
        antonyms: offlineAntonyms.length > 0 ? offlineAntonyms : [] 
      };
    }

    // 2. Query Datamuse in parallel for synonyms and antonyms
    const [synRes, antRes] = await Promise.all([
      fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(engWord.toLowerCase())}&max=4`)
        .then(r => r.ok ? r.json() : [])
        .catch(() => []),
      fetch(`https://api.datamuse.com/words?rel_ant=${encodeURIComponent(engWord.toLowerCase())}&max=4`)
        .then(r => r.ok ? r.json() : [])
        .catch(() => [])
    ]);

    const rawSyns: string[] = Array.isArray(synRes) ? synRes.map((x: any) => x.word) : [];
    const rawAnts: string[] = Array.isArray(antRes) ? antRes.map((x: any) => x.word) : [];

    // 3. Translate back to the source language (if source language is not English)
    const finalSyns: string[] = [];
    const finalAnts: string[] = [];

    const cleanWordLower = word.toLowerCase();

    // Process synonyms
    for (const syn of rawSyns) {
      if (fromCode === "en") {
        if (syn.toLowerCase() !== cleanWordLower) {
          finalSyns.push(syn);
        }
      } else {
        const nativeSyn = await translateTextTraditional(syn, "English", sourceLanguage);
        if (nativeSyn && nativeSyn.toLowerCase() !== cleanWordLower) {
          finalSyns.push(`${nativeSyn} (${syn})`);
        }
      }
    }

    // Process antonyms
    for (const ant of rawAnts) {
      if (fromCode === "en") {
        if (ant.toLowerCase() !== cleanWordLower) {
          finalAnts.push(ant);
        }
      } else {
        const nativeAnt = await translateTextTraditional(ant, "English", sourceLanguage);
        if (nativeAnt && nativeAnt.toLowerCase() !== cleanWordLower) {
          finalAnts.push(`${nativeAnt} (${ant})`);
        }
      }
    }

    return {
      synonyms: finalSyns.length > 0 ? finalSyns : offlineSynonyms,
      antonyms: finalAnts.length > 0 ? finalAnts : offlineAntonyms
    };
  } catch (err) {
    console.error("[TraditionalTranslator] Error retrieving synonyms/antonyms from Datamuse:", err);
    return {
      synonyms: offlineSynonyms,
      antonyms: offlineAntonyms
    };
  }
}

/**
 * Full Paragraph analysis that combines our offline morphological analysis rules
 * with the traditional gtx translation engine. 
 * This processes EVERY and ANY custom text without using AI!
 */
export async function analyzeParagraphTraditional(
  paragraph: string,
  sourceLanguage: string,
  explanationLanguage: "en" | "es"
): Promise<{ words: WordAnalysis[] }> {
  // Extract all unique words and punctuation-cleaned tokens
  const wordsRaw = paragraph.split(/[\s\n]+/);
  const wordsSet = new Set<string>();

  wordsRaw.forEach((raw) => {
    const cleaned = raw.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
    if (cleaned && cleaned.length > 0) {
      wordsSet.add(cleaned);
    }
  });

  const uniqueWordsList = Array.from(wordsSet);

  // Translate all unique words to target explanation language
  const targetLangName = explanationLanguage === "es" ? "Spanish" : "English";
  const translations = await translateWordsBatch(uniqueWordsList, sourceLanguage, targetLangName);

  // Analyze all unique words in parallel
  const promises = uniqueWordsList.map(async (word) => {
    // 1. Perform local rule-based morphological analysis (extract base form, grammar, POS, verbs details, etc.)
    const morphAnalysis = analyzeWordOffline(word, sourceLanguage, explanationLanguage);

    // 2. Overwrite the translation and definition with the live high-quality traditional translations
    const cleanKey = word.toLowerCase();
    const liveTranslation = translations[cleanKey] || morphAnalysis.translation;

    // 3. Retrieve synonyms and antonyms dynamically using Datamuse (No AI!)
    const { synonyms, antonyms } = await getSynonymsAndAntonyms(
      word, 
      sourceLanguage, 
      morphAnalysis.synonyms || [], 
      morphAnalysis.antonyms || []
    );

    // Build educational descriptive definition
    const isEs = explanationLanguage === "es";
    const posLabel = morphAnalysis.partOfSpeech || "Word";
    const gramLabel = morphAnalysis.grammaticalForm || "";

    const liveDefinition = isEs
      ? `Significado: "${liveTranslation}". Analizado morfológicamente como ${posLabel.toLowerCase()} (${gramLabel.toLowerCase()}).`
      : `Meaning: "${liveTranslation}". Contextually analyzed as a ${posLabel.toLowerCase()} (${gramLabel.toLowerCase()}).`;

    return {
      ...morphAnalysis,
      translation: liveTranslation,
      definition: liveDefinition,
      synonyms,
      antonyms
    };
  });

  const finalAnalyses = await Promise.all(promises);

  return { words: finalAnalyses };
}
