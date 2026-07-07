import { WordAnalysis, ExampleSentence, LingueeTranslation } from "../types";
import { germanLexicon } from "./german";
import { frenchLexicon } from "./french";
import { italianLexicon } from "./italian";
import { spanishLexicon } from "./spanish";
import { getOfflineTranslation } from "./offlineTranslator";

// General small offline vocabulary for common words to enhance user-pasted custom texts
const GENERAL_COMMON_GLOSSARY: Record<string, Record<string, any>> = {
  // German common
  "wie": {
    baseForm: "wie", partOfSpeechEn: "Adverb / Conjunction", partOfSpeechEs: "Adverbio / Conjunción",
    grammaticalFormEn: "Adverb of manner / comparison", grammaticalFormEs: "Adverbio de modo",
    definitionEn: "In what way or manner; how.", definitionEs: "De qué manera; cómo / como.",
    translationEn: "how / as", translationEs: "cómo / como",
    genderAndNumber: "N/A", caseUsed: "N/A", regularity: "N/A", isSeparable: "N/A",
    synonyms: ["so wie (just like)"], antonyms: [],
    examples: [{ sentence: "Wie geht es dir?", translationEn: "How are you?", translationEs: "¿Cómo estás?" }]
  },
  "nicht": {
    baseForm: "nicht", partOfSpeechEn: "Adverb", partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Negative particle", grammaticalFormEs: "Partícula negativa",
    definitionEn: "Used to express negation.", definitionEs: "Empleado para negar una acción.",
    translationEn: "not", translationEs: "no",
    genderAndNumber: "N/A", caseUsed: "N/A", regularity: "N/A", isSeparable: "N/A",
    synonyms: [], antonyms: ["ja (yes)"],
    examples: [{ sentence: "Das ist nicht gut.", translationEn: "That is not good.", translationEs: "Eso no es bueno." }]
  },
  "mit": {
    baseForm: "mit", partOfSpeechEn: "Preposition", partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition requiring the Dative case", grammaticalFormEs: "Preposición que requiere Dativo",
    definitionEn: "Accompanied by; with.", definitionEs: "En compañía de; con.",
    translationEn: "with", translationEs: "con",
    genderAndNumber: "N/A", caseUsed: "Dative", regularity: "N/A", isSeparable: "N/A",
    synonyms: [], antonyms: ["ohne (without)"],
    examples: [{ sentence: "Ich gehe mit dir.", translationEn: "I go with you.", translationEs: "Voy contigo." }]
  },
  
  // Spanish common
  "pero": {
    baseForm: "pero", partOfSpeechEn: "Conjunction", partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Adversative Conjunction", grammaticalFormEs: "Conjunción adversativa",
    definitionEn: "Used to introduce a phrase contrasting with what has already been said.",
    definitionEs: "Contrapone un concepto a otro para limitar o aclarar.",
    translationEn: "but", translationEs: "pero / sin embargo",
    genderAndNumber: "N/A", caseUsed: "N/A", regularity: "N/A", isSeparable: "N/A",
    synonyms: ["mas (but)", "sino (but rather)"], antonyms: [],
    examples: [{ sentence: "Es caro, pero bueno.", translationEn: "It's expensive but good.", translationEs: "Es caro, pero bueno." }]
  },
  
  // French common
  "pour": {
    baseForm: "pour", partOfSpeechEn: "Preposition", partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition showing purpose or destination", grammaticalFormEs: "Preposición de causa o finalidad",
    definitionEn: "In order to; intended for.", definitionEs: "Con destino o finalidad hacia algo; para.",
    translationEn: "for / in order to", translationEs: "para / por",
    genderAndNumber: "N/A", caseUsed: "N/A", regularity: "N/A", isSeparable: "N/A",
    synonyms: ["afin de (in order to)"], antonyms: [],
    examples: [{ sentence: "Un cadeau pour toi.", translationEn: "A gift for you.", translationEs: "Un regalo para ti." }]
  }
};

// Main matching dictionary routing
const LEXICONS: Record<string, Record<string, any>> = {
  "german": { ...germanLexicon, ...GENERAL_COMMON_GLOSSARY },
  "french": frenchLexicon,
  "italian": italianLexicon,
  "spanish": spanishLexicon
};

// Clean helpers
function cleanWordForLookup(rawWord: string): string {
  return rawWord
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "")
    .trim()
    .toLowerCase();
}

/**
 * Perform a grammar analysis on any fallback word by looking at its suffixes and properties
 */
function analyzeFallbackWord(word: string, language: string, explanationLanguage: "en" | "es"): WordAnalysis {
  const isEs = explanationLanguage === "es";
  const lowercaseWord = word.toLowerCase();
  const cleanStr = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
  const capitalized = word.charAt(0) === word.charAt(0).toUpperCase() && word.charAt(0) !== word.charAt(0).toLowerCase();

  // Try the smart offline dictionary translator first
  const offlineTrans = getOfflineTranslation(word, language, explanationLanguage);

  // Use values determined by offline translator
  let partOfSpeech = offlineTrans.partOfSpeech;
  let grammaticalForm = offlineTrans.grammaticalForm;
  let baseForm = offlineTrans.baseForm;
  let definition = offlineTrans.definition;
  let translation = offlineTrans.translation;

  let genderAndNumber = "N/A";
  let caseUsed = "N/A";
  let regularity = "reg";
  let isSeparable = "N/A";
  let isVerb = partOfSpeech.toLowerCase() === "verb";
  let partizipII = "N/A";
  let preterite = "N/A";
  let auxiliary = "N/A";

  const synonyms: string[] = [];
  const antonyms: string[] = [];

  // 1. Language specific heuristics to enrich structural metadata
  const langKey = language.toLowerCase();

  if (langKey.includes("german") || langKey === "de") {
    if (capitalized && word.length > 2) {
      if (genderAndNumber === "N/A") {
        if (lowercaseWord.endsWith("ung") || lowercaseWord.endsWith("heit") || lowercaseWord.endsWith("keit") || lowercaseWord.endsWith("schaft")) {
          genderAndNumber = "f";
        } else if (lowercaseWord.endsWith("er") || lowercaseWord.endsWith("ismus")) {
          genderAndNumber = "m";
        } else if (lowercaseWord.endsWith("ment") || lowercaseWord.endsWith("tum") || lowercaseWord.startsWith("ge")) {
          genderAndNumber = "n";
        }
      }
    } else if (lowercaseWord.endsWith("en") || lowercaseWord.endsWith("et") || lowercaseWord.endsWith("st") || lowercaseWord.endsWith("te")) {
      isVerb = true;
      regularity = "reg";
      partizipII = "ge" + baseForm;
      preterite = baseForm.substring(0, baseForm.length - 2) + "te";
      auxiliary = "haben";
    }
  } 
  else if (langKey.includes("french") || langKey === "fr") {
    if (lowercaseWord.endsWith("er") || lowercaseWord.endsWith("ir") || lowercaseWord.endsWith("re")) {
      isVerb = true;
      partizipII = lowercaseWord.endsWith("er") ? lowercaseWord.slice(0, -2) + "é" : lowercaseWord + "t";
      auxiliary = "avoir";
    } else if (lowercaseWord.endsWith("tion") || lowercaseWord.endsWith("té")) {
      genderAndNumber = "f";
    }
  } 
  else if (langKey.includes("spanish") || langKey === "es") {
    if (lowercaseWord.endsWith("ar") || lowercaseWord.endsWith("er") || lowercaseWord.endsWith("ir")) {
      isVerb = true;
      partizipII = lowercaseWord.endsWith("ar") ? lowercaseWord.slice(0, -2) + "ado" : lowercaseWord.slice(0, -2) + "ido";
      auxiliary = "haber";
    } else if (lowercaseWord.endsWith("ción") || lowercaseWord.endsWith("tad") || lowercaseWord.endsWith("dad")) {
      genderAndNumber = "f";
    } else if (lowercaseWord.endsWith("os") || lowercaseWord.endsWith("as")) {
      genderAndNumber = "pl.";
    }
  } 
  else if (langKey.includes("italian") || langKey === "it") {
    if (lowercaseWord.endsWith("are") || lowercaseWord.endsWith("ere") || lowercaseWord.endsWith("ire")) {
      isVerb = true;
      partizipII = lowercaseWord.endsWith("are") ? lowercaseWord.slice(0, -3) + "ato" : lowercaseWord.slice(0, -3) + "ito";
      auxiliary = "avere";
    } else if (lowercaseWord.endsWith("zione") || lowercaseWord.endsWith("tà")) {
      genderAndNumber = "f";
    }
  }

  // Generate generic examples
  const exampleSentence = language === "German" 
    ? { sentence: `Hier ist ein Beispiel mit dem Wort '${cleanStr}'.`, translationEn: `Here is an example with the word '${cleanStr}'.`, translationEs: `Aquí hay un ejemplo con la palabra '${cleanStr}'.` }
    : language === "French"
    ? { sentence: `Voici un exemple avec le mot '${cleanStr}'.`, translationEn: `Here is an example with the word '${cleanStr}'.`, translationEs: `Aquí hay un ejemplo con la palabra '${cleanStr}'.` }
    : language === "Italian"
    ? { sentence: `Ecco un esempio con la parola '${cleanStr}'.`, translationEn: `Here is an example with the word '${cleanStr}'.`, translationEs: `Aquí hay un ejemplo con la palabra '${cleanStr}'.` }
    : { sentence: `Aquí hay una frase típica con '${cleanStr}'.`, translationEn: `Here is a typical sentence with '${cleanStr}'.`, translationEs: `Aquí hay una frase típica con '${cleanStr}'.` };

  const examples: ExampleSentence[] = [
    {
      sentence: exampleSentence.sentence,
      translation: isEs ? exampleSentence.translationEs : exampleSentence.translationEn
    }
  ];

  return {
    word: cleanStr,
    baseForm,
    partOfSpeech,
    grammaticalForm,
    definition,
    translation,
    examples,
    verbDetails: { isVerb, partizipII, preterite, auxiliary },
    genderAndNumber,
    caseUsed,
    regularity,
    isSeparable,
    synonyms,
    antonyms,
    lingueeTranslations: []
  };
}

/**
 * Main entrance API for analyzing an extracted word offline
 */
export function analyzeWordOffline(
  word: string,
  sourceLanguage: string,
  explanationLanguage: "en" | "es"
): WordAnalysis {
  const isEs = explanationLanguage === "es";
  const cleanKey = cleanWordForLookup(word);

  // Identify matching language dictionary
  let dictionaryName = "german";
  const normLang = sourceLanguage.toLowerCase();
  if (normLang.includes("germ") || normLang === "de") {
    dictionaryName = "german";
  } else if (normLang.includes("fren") || normLang === "fr") {
    dictionaryName = "french";
  } else if (normLang.includes("ital") || normLang === "it") {
    dictionaryName = "italian";
  } else if (normLang.includes("span") || normLang === "es") {
    dictionaryName = "spanish";
  }

  const lex = LEXICONS[dictionaryName] || germanLexicon;
  const entry = lex[cleanKey] || lex[word];

  if (entry) {
    // Convert lexical entry into requested translation languages
    return {
      word: word,
      baseForm: entry.baseForm || word,
      partOfSpeech: isEs ? (entry.partOfSpeechEs || entry.partOfSpeechEn) : entry.partOfSpeechEn,
      grammaticalForm: isEs ? (entry.grammaticalFormEs || entry.grammaticalFormEn) : entry.grammaticalFormEn,
      definition: isEs ? (entry.definitionEs || entry.definitionEn) : entry.definitionEn,
      translation: isEs ? (entry.translationEs || entry.translationEn) : entry.translationEn,
      examples: (entry.examples || []).map((ex: any) => ({
        sentence: ex.sentence,
        translation: isEs ? (ex.translationEs || ex.translationEn) : ex.translationEn
      })),
      verbDetails: entry.verbDetails || { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
      genderAndNumber: entry.genderAndNumber || "N/A",
      caseUsed: entry.caseUsed || "N/A",
      regularity: entry.regularity || "N/A",
      isSeparable: entry.isSeparable || "N/A",
      synonyms: entry.synonyms || [],
      antonyms: entry.antonyms || [],
      lingueeTranslations: isEs ? (entry.lingueeTranslationsEs || entry.lingueeTranslationsEn || []) : (entry.lingueeTranslationsEn || [])
    };
  }

  // Fallback to rule-based morphological generation
  return analyzeFallbackWord(word, sourceLanguage, explanationLanguage);
}

/**
 * Main entrance API for analyzing a full paragraph offline
 */
export function analyzeParagraphOffline(
  paragraph: string,
  sourceLanguage: string,
  explanationLanguage: "en" | "es"
): { words: WordAnalysis[] } {
  // Extract all unique words and punctuation cleaned words
  const wordsRaw = paragraph.split(/[\s\n]+/);
  const wordsSet = new Set<string>();

  wordsRaw.forEach((raw) => {
    const cleaned = raw.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
    if (cleaned && cleaned.length > 0) {
      wordsSet.add(cleaned);
      wordsSet.add(raw); // Add raw punctuation in case UI maps it
    }
  });

  const finalAnalyses: WordAnalysis[] = [];
  const processedKeys = new Set<string>();

  wordsSet.forEach((w) => {
    const lowerKey = w.toLowerCase();
    const cleanLookup = cleanWordForLookup(w);
    
    // De-duplicate matches
    if (processedKeys.has(cleanLookup)) return;
    processedKeys.add(cleanLookup);

    const matchAnalysis = analyzeWordOffline(w, sourceLanguage, explanationLanguage);
    finalAnalyses.push(matchAnalysis);
  });

  return { words: finalAnalyses };
}
