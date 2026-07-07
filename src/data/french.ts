import { WordAnalysis, LingueeTranslation } from "../types";

export const frenchLexicon: Record<string, any> = {
  "longtemps": {
    baseForm: "longtemps",
    partOfSpeechEn: "Adverb",
    partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Temporal Adverb",
    grammaticalFormEs: "Adverbio de tiempo",
    definitionEn: "For a long time; of long duration.",
    definitionEs: "Durante mucho tiempo; de larga duración.",
    translationEn: "for a long time / long",
    translationEs: "mucho tiempo / desde hace mucho",
    examples: [
      { sentence: "Je l'ai attendu longtemps.", translationEn: "I waited for him for a long time.", translationEs: "Le esperé mucho tiempo." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["durablement (lastingly)"],
    antonyms: ["brièvement (briefly)"],
    lingueeTranslationsEn: [
      { term: "for a long time", partOfSpeech: "adv", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "mucho tiempo", partOfSpeech: "adv", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "je": {
    baseForm: "je",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "First-Person Singular Subject Pronoun",
    grammaticalFormEs: "Pronombre de Sujeto de Primera Persona Singular",
    definitionEn: "Used by a speaker to refer to himself or herself.",
    definitionEs: "Utilizado por el hablante para referirse a sí mismo.",
    translationEn: "I",
    translationEs: "yo",
    examples: [
      { sentence: "Je parle français.", translationEn: "I speak French.", translationEs: "Hablo francés." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Nominative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["moi (me)"],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "me": {
    baseForm: "me",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "First-Person Singular Reflexive/Object Pronoun",
    grammaticalFormEs: "Pronombre Reflexivo/Objeto de Primera Persona Singular",
    definitionEn: "Refers back to the speaker as reflexive object or indirect/direct object.",
    definitionEs: "Se refiere al hablante como complemento directo, indirecto o reflexivo.",
    translationEn: "me / myself",
    translationEs: "me / a mí",
    examples: [
      { sentence: "Je me rase le matin.", translationEn: "I shave myself in the morning.", translationEs: "Me afeito por la mañana." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Accusative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: []
  },
  "suis": {
    baseForm: "être",
    partOfSpeechEn: "Verb / Auxiliary",
    partOfSpeechEs: "Verbo / Auxiliar",
    grammaticalFormEn: "First-Person Singular Present Indicative (used representationally or as reflexive auxiliary)",
    grammaticalFormEs: "Primera Persona Singular del Presente de Indicativo (usado como auxiliar reflexivo)",
    definitionEn: "To be (or auxiliary used in French for reflexive verbs and verbs of motion, e.g. je me suis couché).",
    definitionEs: "Ser o estar (también el auxiliar reflexivo de la voz pasiva o tiempos compuestos de ciertos verbos).",
    translationEn: "am / have (as auxiliary)",
    translationEs: "soy / estoy / me he (como auxiliar)",
    examples: [
      { sentence: "Je suis fatigué.", translationEn: "I am tired.", translationEs: "Estoy cansado." },
      { sentence: "Je me suis réveillé.", translationEn: "I woke up.", translationEs: "Me he despertado." }
    ],
    verbDetails: { isVerb: true, partizipII: "été", preterite: "fus", auxiliary: "avoir" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: []
  },
  "couché": {
    baseForm: "coucher",
    partOfSpeechEn: "Verb (used in part. form / reflexive)",
    partOfSpeechEs: "Verbo (usado en participio / reflexivo)",
    grammaticalFormEn: "Past Participle, Masculine Singular",
    grammaticalFormEs: "Participio Pasado, Masculino Singular",
    definitionEn: "Placed in a horizontal position to sleep; gone to bed.",
    definitionEs: "Puesto en posición horizontal para dormir; acostado.",
    translationEn: "gone to bed / layer / reclined",
    translationEs: "acostado / ido a la cama",
    examples: [
      { sentence: "Il s'est couché tard.", translationEn: "He went to bed late.", translationEs: "Él se acostó tarde." }
    ],
    verbDetails: { isVerb: true, partizipII: "couché", preterite: "coucha", auxiliary: "avoir" },
    genderAndNumber: "m",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["endormi (asleep)"],
    antonyms: ["levé (risen / stood up)"]
  },
  "de": {
    baseForm: "de",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Simple preposition or part of adverbial collocation",
    grammaticalFormEs: "Preposición simple o parte de frase adverbial",
    definitionEn: "Connecting word expressing origin, possession, or adverbial specifications (as in 'de bonne heure').",
    definitionEs: "Nexo que expresa posesión, origen o especificación adverbial.",
    translationEn: "of / from / at",
    translationEs: "de / desde / a",
    examples: [
      { sentence: "Le livre de Marie.", translationEn: "Marie's book.", translationEs: "El libro de María." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: []
  },
  "bonne": {
    baseForm: "bon",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "Excellent; agreeable; displaying goodness (feminine form).",
    definitionEs: "Excelente; agradable; de buena calidad (forma femenina).",
    translationEn: "good / early (in context)",
    translationEs: "buena / temprano (en contexto)",
    examples: [
      { sentence: "C'est une bonne idée.", translationEn: "It is a good idea.", translationEs: "Es una buena idea." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "f",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["agréable (pleasant)"],
    antonyms: ["mauvaise (bad)"]
  },
  "heure": {
    baseForm: "heure",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "Unit of time equal to 60 minutes, or refers to a specific point of clock time.",
    definitionEs: "Unidad de tiempo que equivale a sesenta minutos, o momento del día.",
    translationEn: "hour / time / o'clock",
    translationEs: "hora / tiempo",
    examples: [
      { sentence: "Il est une heure.", translationEn: "It is one o'clock.", translationEs: "Es la una." },
      { sentence: "À la bonne heure !", translationEn: "Well done / excellent!", translationEs: "¡En hora buena!" }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "f",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["moment (moment)"],
    antonyms: []
  },
  "parfois": {
    baseForm: "parfois",
    partOfSpeechEn: "Adverb",
    partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Adverb of Frequency",
    grammaticalFormEs: "Adverbio de frecuencia",
    definitionEn: "On some occasions; occasionally.",
    definitionEs: "A veces; en algunas ocasiones.",
    translationEn: "sometimes / occasionally",
    translationEs: "a veces / de vez en cuando",
    examples: [
      { sentence: "Parfois il pleut en été.", translationEn: "Sometimes it rains in summer.", translationEs: "A veces llueve en verano." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["quelquefois (sometimes)", "par moments (at times)"],
    antonyms: ["toujours (always)", "jamais (never)"]
  },
  "à": {
    baseForm: "à",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Simple preposition with accent",
    grammaticalFormEs: "Preposición simple con tilde",
    definitionEn: "Expresses location, direction, time, or manner (to, at, in).",
    definitionEs: "Expresa ubicación, término de dirección, tiempo o modo.",
    translationEn: "to / at / in",
    translationEs: "a / en",
    examples: [
      { sentence: "Je vais à la bibliothèque.", translationEn: "I go to the library.", translationEs: "Voy a la biblioteca." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A"
  },
  "peine": {
    baseForm: "peine",
    partOfSpeechEn: "Noun / Adverb part",
    partOfSpeechEs: "Sustantivo / Adverbio",
    grammaticalFormEn: "Feminine Singular (in 'à peine' acting as adverbial phrase)",
    grammaticalFormEs: "Femenino Singular (en 'à peine' actúa de frase adverbial)",
    definitionEn: "Relates to effort or difficulty. 'À peine' means barely or hardly.",
    definitionEs: "Sustantivo que indica castigo o esfuerzo. 'À peine' significa apenas o escasamente.",
    translationEn: "scarcely / barely / with difficulty",
    translationEs: "apenas / a duras penas",
    examples: [
      { sentence: "Il pouvait à peine parler.", translationEn: "He could barely speak.", translationEs: "Apenas podía hablar." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "f",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["difficilement (with difficulty)", "tout juste (just barely)"],
    antonyms: ["facilement (easily)"]
  },
  "ma": {
    baseForm: "mon",
    partOfSpeechEn: "Determiner / Possessive",
    partOfSpeechEs: "Determinante / Posesivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "Possessive adjective indicating belonging to the speaker for a feminine noun.",
    definitionEs: "Determinante posesivo de género femenino singular para la primera persona.",
    translationEn: "my",
    translationEs: "mi",
    examples: [
      { sentence: "C'est ma voiture.", translationEn: "That's my car.", translationEs: "Es mi coche." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "f",
    caseUsed: "N/A"
  },
  "bougie": {
    baseForm: "bougie",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "A cylinder of wax with a central wick which is lit to provide light.",
    definitionEs: "Cilindro de cera con mecha en el centro para dar luz; vela.",
    translationEn: "candle / spark plug",
    translationEs: "vela / bujía",
    examples: [
      { sentence: "La bougie éclaire la pièce.", translationEn: "The candle lights the room.", translationEs: "La vela ilumina el cuarto." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "f",
    caseUsed: "N/A",
    regularity: "reg",
    synonyms: ["chandelle (candle)", "bougeoir (candle-holder)"],
    antonyms: []
  },
  "éteinte": {
    baseForm: "éteindre",
    partOfSpeechEn: "Verb (used as adjective)",
    partOfSpeechEs: "Verbo (usado como adjetivo)",
    grammaticalFormEn: "Past Participle, Feminine Singular",
    grammaticalFormEs: "Participio Pasado, Femenino Singular",
    definitionEn: "Extinguished; no longer burning or shining.",
    definitionEs: "Apagado; que ya no arde ni brilla (vela, lámpara).",
    translationEn: "extinguished / blown out / off",
    translationEs: "apagada / extinta",
    examples: [
      { sentence: "La bougie est aujourd'hui éteinte.", translationEn: "The candle is today extinguished.", translationEs: "La vela hoy está apagada." }
    ],
    verbDetails: { isVerb: true, partizipII: "éteint", preterite: "éteignit", auxiliary: "avoir" },
    genderAndNumber: "f",
    caseUsed: "N/A",
    regularity: "irreg",
    synonyms: ["soufflée (blown out)"],
    antonyms: ["allumée (lit)"]
  },
  "mes": {
    baseForm: "mon",
    partOfSpeechEn: "Determiner / Possessive",
    partOfSpeechEs: "Determinante / Posesivo",
    grammaticalFormEn: "Plural (both Masculine and Feminine)",
    grammaticalFormEs: "Plural (tanto Masculino como Femenino)",
    definitionEn: "Possessive determiner indicating plural possessions of the speaker.",
    definitionEs: "Determinante posesivo plural de primera persona.",
    translationEn: "my",
    translationEs: "mis",
    examples: [
      { sentence: "Mes amis sont venus.", translationEn: "My friends came.", translationEs: "Mis amigos vinieron." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl."
  },
  "yeux": {
    baseForm: "œil",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Irregular Plural of 'œil'",
    grammaticalFormEs: "Plural Irregular de 'œil' (ojo)",
    definitionEn: "The visual organs in humans and animals.",
    definitionEs: "Órganos visuales de los humanos y animales; ojos.",
    translationEn: "eyes",
    translationEs: "ojos",
    examples: [
      { sentence: "Elle a les yeux bleus.", translationEn: "She has blue eyes.", translationEs: "Ella tiene ojos azules." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "irreg",
    synonyms: ["regard (gaze)"],
    antonyms: []
  },
  "se": {
    baseForm: "se",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "Third-Person Singular/Plural Reflexive Pronoun",
    grammaticalFormEs: "Pronombre Reflexivo de Tercera Persona",
    definitionEn: "Used in pronominal verbs to refer back to the third-person subject.",
    definitionEs: "Utilizado en verbos pronominales de tercera persona para referirse de vuelta al sujeto.",
    translationEn: "himself / herself / themselves",
    translationEs: "se / a sí mismo",
    examples: [
      { sentence: "Ils se regardent.", translationEn: "They look at each other.", translationEs: "Se miran entre sí." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "N/A"
  },
  "fermaient": {
    baseForm: "fermer",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Plural Imperfect Indicative",
    grammaticalFormEs: "Tercera Persona Plural del Pretérigo Imperfecto (Copretérito)",
    definitionEn: "Were closing; making a space inaccessible or bringing eyelids together.",
    definitionEs: "Se cerraban; juntar los párpados de los ojos o tapar un espacio.",
    translationEn: "were closing / closed",
    translationEs: "se cerraban / cerraban",
    examples: [
      { sentence: "Ses yeux se fermaient de fatigue.", translationEn: "His eyes closed from fatigue.", translationEs: "Sus ojos se cerraban por el cansancio." }
    ],
    verbDetails: { isVerb: true, partizipII: "fermé", preterite: "ferma", auxiliary: "avoir" },
    genderAndNumber: "pl.",
    regularity: "reg",
    synonyms: ["closaient (were shutting)"],
    antonyms: ["ouvraient (were opening)"]
  },
  "si": {
    baseForm: "si",
    partOfSpeechEn: "Adverb",
    partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Adverb of Degree",
    grammaticalFormEs: "Adverbio de grado",
    definitionEn: "To such a high degree; so (e.g. 'si vite' = so fast). Also means 'yes' or 'if' in other contexts.",
    definitionEs: "En tan alto grado; tan (ej. 'si vite' = tan rápido).",
    translationEn: "so / as",
    translationEs: "tan / de tal manera",
    examples: [
      { sentence: "Il est si gentil !", translationEn: "He is so kind!", translationEs: "¡Él es tan amable!" }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "N/A"
  },
  "vite": {
    baseForm: "vite",
    partOfSpeechEn: "Adverb",
    partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Adverb of Manner",
    grammaticalFormEs: "Adverbio de modo",
    definitionEn: "At high speed; quickly; rapidly.",
    definitionEs: "A gran velocidad; rápido; deprisa.",
    translationEn: "fast / quickly / rapidly",
    translationEs: "rápido / deprisa",
    examples: [
      { sentence: "Il court très vite.", translationEn: "He runs very fast.", translationEs: "Él corre muy rápido." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "N/A",
    synonyms: ["rapidement (rapidly)"],
    antonyms: ["lentement (slowly)"]
  },
  "que": {
    baseForm: "que",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Subordinating Conjunction",
    grammaticalFormEs: "Conjunción subordinativa",
    definitionEn: "Connects independent clause to dependent clause (that).",
    definitionEs: "Introduce una oración subordinada o término de comparación (que / como).",
    translationEn: "that / as / than",
    translationEs: "que",
    examples: [
      { sentence: "Je crois qu'il va pleuvoir.", translationEn: "I think that it is going to rain.", translationEs: "Creo que va a llover." }
    ],
    verbDetails: { isVerb: false }
  },
  "n": {
    baseForm: "ne",
    partOfSpeechEn: "Adverb (particle)",
    partOfSpeechEs: "Adverbio (partícula)",
    grammaticalFormEn: "Elided form of negative 'ne' before vowel",
    grammaticalFormEs: "Forma elidida de la partícula negativa 'ne' delante de vocal",
    definitionEn: "First part of the typical French two-part negation ('ne... pas').",
    definitionEs: "Primera parte de la negación compuesta en el francés ('ne... pas').",
    translationEn: "not",
    translationEs: "no",
    examples: [
      { sentence: "Je n'ai pas faim.", translationEn: "I am not hungry.", translationEs: "No tengo hambre." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "N/A"
  },
  "avais": {
    baseForm: "avoir",
    partOfSpeechEn: "Verb / Auxiliary",
    partOfSpeechEs: "Verbo / Auxiliar",
    grammaticalFormEn: "First-Person Singular Imperfect Indicative",
    grammaticalFormEs: "Primera Persona Singular del Pretérito Imperfecto de Indicativo (Copretérito)",
    definitionEn: "Possessed (or auxiliary for past tense) in the speaker's past state.",
    definitionEs: "Poseía o tenía (también auxiliar para formar tiempos compuestos en pasado).",
    translationEn: "had",
    translationEs: "tenía / había",
    examples: [
      { sentence: "J'avais dix ans.", translationEn: "I was ten years old (had 10 years).", translationEs: "Tenía diez años." }
    ],
    verbDetails: { isVerb: true, partizipII: "eu", preterite: "eus", auxiliary: "avoir" },
    regularity: "irreg",
    isSeparable: "N/A"
  },
  "pas": {
    baseForm: "pas",
    partOfSpeechEn: "Adverb (particle)",
    partOfSpeechEs: "Adverbio (partícula)",
    grammaticalFormEn: "Negative adverb component",
    grammaticalFormEs: "Componente adverbial de negación",
    definitionEn: "Second part of standard negation ('ne... pas') in French.",
    definitionEs: "Segunda parte de la negación compuesta estándar del francés.",
    translationEn: "not",
    translationEs: "no",
    examples: [
      { sentence: "Ce n'est pas difficile.", translationEn: "It is not difficult.", translationEs: "No es difícil." }
    ],
    verbDetails: { isVerb: false }
  },
  "le": {
    baseForm: "le",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Masculine Singular",
    grammaticalFormEs: "Masculino Singular",
    definitionEn: "Definite article representing a specific masculine noun.",
    definitionEs: "Artículo definido para sustantivo masculino singular.",
    translationEn: "the",
    translationEs: "el",
    examples: [
      { sentence: "Le chat dort.", translationEn: "The cat sleeps.", translationEs: "El gato duerme." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m"
  },
  "temps": {
    baseForm: "temps",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Singular (spelled with trailing -s in singular)",
    grammaticalFormEs: "Masculino Singular (se escribe con -s final incluso en singular)",
    definitionEn: "The indefinite continued progress of existence; clock time or climate weather.",
    definitionEs: "Dimensión física que mide la duración; período de horas o clima.",
    translationEn: "time / weather",
    translationEs: "tiempo / época",
    examples: [
      { sentence: "Je n'ai pas le temps.", translationEn: "I don't have the time.", translationEs: "No tengo tiempo." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m",
    regularity: "reg",
    synonyms: ["durée (duration)", "époque (era)"],
    antonyms: []
  },
  "dire": {
    baseForm: "dire",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Infinitive form",
    grammaticalFormEs: "Infinitivo",
    definitionEn: "To speak, articulate or state words to communicate.",
    definitionEs: "Expresar oralmente o por escrito una idea; decir.",
    translationEn: "to say / to tell",
    translationEs: "decir",
    examples: [
      { sentence: "Que voulez-vous dire ?", translationEn: "What do you want to say?", translationEs: "¿Qué quiere decir?" }
    ],
    verbDetails: { isVerb: true, partizipII: "dit", preterite: "dit", auxiliary: "avoir" },
    regularity: "irreg"
  },
  "endors": {
    baseForm: "endormir",
    partOfSpeechEn: "Verb (used reflexively 's'endormir')",
    partOfSpeechEs: "Verbo (usado como reflexivo 's'endormir')",
    grammaticalFormEn: "First-Person Singular Present Indicative",
    grammaticalFormEs: "Primera Persona Singular del Presente de Indicativo",
    definitionEn: "Falling asleep; drifting into slumber.",
    definitionEs: "Quedarse dormido; entregarse al sueño.",
    translationEn: "fall asleep / go to sleep",
    translationEs: "me duermo / concilio el sueño",
    examples: [
      { sentence: "Je m'endors très rapidement.", translationEn: "I fall asleep very quickly.", translationEs: "Me duermo muy rápidamente." }
    ],
    verbDetails: { isVerb: true, partizipII: "endormi", preterite: "endormit", auxiliary: "être" },
    regularity: "irreg",
    synonyms: ["assoupis (doze)"],
    antonyms: ["éveille (awaken)"]
  },
  "et": {
    baseForm: "et",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Coordinating Conjunction",
    grammaticalFormEs: "Conjunción coordinada",
    definitionEn: "Used to link words or sentences together.",
    definitionEs: "Une oraciones o palabras equivalentes.",
    translationEn: "and",
    translationEs: "y",
    examples: [
      { sentence: "Toi et moi.", translationEn: "You and me.", translationEs: "Tú y yo." }
    ],
    verbDetails: { isVerb: false }
  },
  "une": {
    baseForm: "un",
    partOfSpeechEn: "Determiner / Indefinite Article",
    partOfSpeechEs: "Determinante / Artículo Indefinido",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "Indefinite article showing feminine singular noun.",
    definitionEs: "Artículo indeterminado para sustantivos femeninos en singular.",
    translationEn: "a / an / one",
    translationEs: "una / un",
    examples: [
      { sentence: "Une belle journée.", translationEn: "A beautiful day.", translationEs: "Un hermoso día." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f"
  },
  "demi-heure": {
    baseForm: "demi-heure",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular (compound word)",
    grammaticalFormEs: "Femenino Singular (palabra compuesta)",
    definitionEn: "An interval of time spanning thirty minutes.",
    definitionEs: "Período temporal de treinta minutos; media hora.",
    translationEn: "half an hour",
    translationEs: "media hora",
    examples: [
      { sentence: "Le train arrive dans une demi-heure.", translationEn: "The train arrives in half an hour.", translationEs: "El tren llega en media hora." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["trente minutes (30 minutes)"],
    antonyms: []
  },
  "après": {
    baseForm: "après",
    partOfSpeechEn: "Preposition / Adverb",
    partOfSpeechEs: "Preposición / Adverbio",
    grammaticalFormEn: "Simple temporal marker",
    grammaticalFormEs: "Marcador temporal simple",
    definitionEn: "Subsequent to in time; behind in place (after, afterwards).",
    definitionEs: "Posterior en el tiempo; después.",
    translationEn: "after / afterwards",
    translationEs: "después / luego de",
    examples: [
      { sentence: "Après le dîner, nous marchons.", translationEn: "After dinner, we walk.", translationEs: "Después de cenar caminamos." }
    ],
    verbDetails: { isVerb: false }
  },
  "la": {
    baseForm: "la",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "Definite article representing a specific feminine singular noun.",
    definitionEs: "Artículo definido femenino singular.",
    translationEn: "the",
    translationEs: "la",
    examples: [
      { sentence: "La lune brille.", translationEn: "The moon shines.", translationEs: "La luna brilla." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f"
  },
  "pensée": {
    baseForm: "pensée",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "An idea, opinion, or product of mental activity.",
    definitionEs: "Idea, concepto o imagen mental fruto de la reflexión; pensamiento.",
    translationEn: "thought / idea / reflection",
    translationEs: "pensamiento / reflexión / idea",
    examples: [
      { sentence: "Cette pensée me réconforte.", translationEn: "This thought comforts me.", translationEs: "Este pensamiento me reconforta." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["idée (idea)", "réflexion (reflection)"],
    antonyms: []
  },
  "qu": {
    baseForm: "que",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Elided subordinate conjunction before vowel",
    grammaticalFormEs: "Forma elidida de conjunción antes de vocal",
    definitionEn: "Elided form of 'que' (that) linking clauses.",
    definitionEs: "Nexo elidido que conecta cláusulas subordinadas.",
    translationEn: "that",
    translationEs: "que",
    examples: [],
    verbDetails: { isVerb: false }
  },
  "il": {
    baseForm: "il",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "Third-Person Singular Nominative Masculine",
    grammaticalFormEs: "Tercera Persona Singular Nominativo Masculino",
    definitionEn: "Subject pronoun representing a male or an impersonal subject (such as 'il était' - it was).",
    definitionEs: "Pronombre sujeto masculino singular (también sujeto impersonal).",
    translationEn: "he / it (impersonal)",
    translationEs: "él / hace / ello",
    examples: [
      { sentence: "Il pleut dehors.", translationEn: "It rains outside.", translationEs: "Llueve afuera." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m"
  },
  "était": {
    baseForm: "être",
    partOfSpeechEn: "Verb / Copula",
    partOfSpeechEs: "Verbo / Cópula",
    grammaticalFormEn: "Third-Person Singular Imperfect Indicative",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito Imperfecto (Copretérito)",
    definitionEn: "Was; existed or linked subjects to description back in past.",
    definitionEs: "Era o estaba; expresión de tiempo o características pasadas de un objeto.",
    translationEn: "was / used to be",
    translationEs: "era / estaba / hacía (tiempo)",
    examples: [
      { sentence: "Il était une fois...", translationEn: "Once upon a time (there was)...", translationEs: "Érase una vez..." }
    ],
    verbDetails: { isVerb: true, partizipII: "été", preterite: "fut", auxiliary: "avoir" },
    regularity: "irreg"
  },
  "chercher": {
    baseForm: "chercher",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Infinitive form",
    grammaticalFormEs: "Infinitivo",
    definitionEn: "To look for; try to find or obtain.",
    definitionEs: "Hacer lo necesario para hallar personas, objetos o metas; buscar.",
    translationEn: "to search / to look for / to seek",
    translationEs: "buscar / intentar encontrar",
    examples: [
      { sentence: "Il va chercher de l'aide.", translationEn: "He goes to seek help.", translationEs: "Él va a buscar ayuda." }
    ],
    verbDetails: { isVerb: true, partizipII: "cherché", preterite: "chercha", auxiliary: "avoir" },
    regularity: "reg",
    synonyms: ["quérir (seek)", "trouver (find - antonym)"],
    antonyms: ["perdre (lose)"]
  },
  "sommeil": {
    baseForm: "sommeil",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Singular",
    grammaticalFormEs: "Masculino Singular",
    definitionEn: "The natural state of rest of the body; slumber or sleep.",
    definitionEs: "Estado de reposo físico y mental natural; sueño.",
    translationEn: "sleep / slumber / sleepiness",
    translationEs: "sueño / reposo",
    examples: [
      { sentence: "J'ai un sommeil lourd.", translationEn: "I have a heavy sleep.", translationEs: "Tengo un sueño pesado." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m",
    regularity: "reg",
    synonyms: ["repos (rest)", "somme (nap)"],
    antonyms: ["éveil (awake state)"]
  },
  "éveillait": {
    baseForm: "éveiller",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Imperfect Indicative",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito Imperfecto (Copretérito)",
    definitionEn: "Was awaking or causing to wake up.",
    definitionEs: "Causaba despertar; interrumpía el sueño o alertaba.",
    translationEn: "was awakening / woke up",
    translationEs: "despertaba / me despertaba",
    examples: [
      { sentence: "Le bruit m'éveillait chaque nuit.", translationEn: "The noise woke me up every night.", translationEs: "El ruido me despertaba cada noche." }
    ],
    verbDetails: { isVerb: true, partizipII: "éveillé", preterite: "éveilla", auxiliary: "avoir" },
    regularity: "reg",
    synonyms: ["réveillait (woke up)"],
    antonyms: ["endormait (made fall asleep)"]
  }
};
