export interface LanguageDetection {
  languageNameEn: string;
  languageNameEs: string;
  languageCode: string;
  flagEmoji: string;
}

export interface ExampleSentence {
  sentence: string;
  translation: string;
  translationEn?: string;
  translationEs?: string;
}

export interface LingueeTranslation {
  term: string;
  partOfSpeech: string;
  frequencyTag?: string;
  examples?: {
    originalSentence: string;
    translatedSentence: string;
  }[];
}

export interface WordAnalysis {
  word: string;
  baseForm: string;
  partOfSpeech: string;
  grammaticalForm: string;
  definition: string;
  translation: string;
  examples: ExampleSentence[];
  verbDetails: {
    isVerb: boolean;
    partizipII: string;
    preterite: string;
    auxiliary: string;
  };
  genderAndNumber: string;
  caseUsed: string;
  regularity: string;
  isSeparable: string;
  synonyms: string[];
  antonyms: string[];
  lingueeTranslations: LingueeTranslation[];
}

export interface PresetParagraph {
  tag: string;
  language: string;
  flag: string;
  title: string;
  text: string;
}
