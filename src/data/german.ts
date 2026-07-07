import { WordAnalysis, LingueeTranslation } from "../types";

export const germanLexicon: Record<string, any> = {
  "als": {
    baseForm: "als",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunction",
    grammaticalFormEn: "Subordinating conjunction",
    grammaticalFormEs: "Conjunción subordinada",
    definitionEn: "Expresses a temporal relationship in the past (when, as).",
    definitionEs: "Expresa una relación temporal en el pasado (cuando, mientras).",
    translationEn: "when / as",
    translationEs: "cuando / como",
    examples: [
      { sentence: "Als ich ein Kind war, las ich viel.", translationEn: "When I was a child, I read a lot.", translationEs: "Cuando era niño, leía mucho." },
      { sentence: "Er kam an, als ich schlief.", translationEn: "He arrived as I was sleeping.", translationEs: "Él llegó mientras yo dormía." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["wenn (if/when)", "während (while)"],
    antonyms: ["N/A"],
    lingueeTranslationsEn: [
      { term: "when", partOfSpeech: "conj", frequencyTag: "(often used)", examples: [{ originalSentence: "Als er ankam, fing es an zu regnen.", translatedSentence: "When he arrived, it started to rain." }] }
    ],
    lingueeTranslationsEs: [
      { term: "cuando", partOfSpeech: "conj", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Als er ankam, fing es an zu regnen.", translatedSentence: "Cuando llegó, empezó a llover." }] }
    ]
  },
  "gregor": {
    baseForm: "Gregor",
    partOfSpeechEn: "Proper Noun",
    partOfSpeechEs: "Nombre Propio",
    grammaticalFormEn: "Subject, Masculine Singular",
    grammaticalFormEs: "Sujeto, Masculino Singular",
    definitionEn: "A male given name, the protagonist of Kafka's 'Metamorphosis'.",
    definitionEs: "Nombre propio masculino, el protagonista de la obra de Kafka.",
    translationEn: "Gregor",
    translationEs: "Gregorio",
    examples: [
      { sentence: "Gregor Samsa erwachte eines Morgens.", translationEn: "Gregor Samsa woke up one morning.", translationEs: "Gregorio Samsa se despertó una mañana." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Nominative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "samsa": {
    baseForm: "Samsa",
    partOfSpeechEn: "Proper Noun",
    partOfSpeechEs: "Nombre Propio",
    grammaticalFormEn: "Family name, Masculine Singular",
    grammaticalFormEs: "Apellido, Masculino Singular",
    definitionEn: "LastName of Gregor in Franz Kafka's story.",
    definitionEs: "Apellido de Gregorio en la historia de Franz Kafka.",
    translationEn: "Samsa",
    translationEs: "Samsa",
    examples: [
      { sentence: "Das Schicksal von Samsa ist tragisch.", translationEn: "The fate of Samsa is tragic.", translationEs: "El destino de Samsa es trágico." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Nominative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "eines": {
    baseForm: "ein",
    partOfSpeechEn: "Determiner / Indefinite Article",
    partOfSpeechEs: "Determinante / Artículo Indefinido",
    grammaticalFormEn: "Genitive Masculine Singular",
    grammaticalFormEs: "Genitivo Masculino Singular",
    definitionEn: "Indefinite article showing genitive possession or indefinite time.",
    definitionEs: "Artículo indefinido que muestra posesión genitiva o tiempo impreciso.",
    translationEn: "of a / one",
    translationEs: "de un / una",
    examples: [
      { sentence: "Eines Tages werden wir uns wiedersehen.", translationEn: "One day we will see each other again.", translationEs: "Un día nos volveremos a ver." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Genitive",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["einzigen (single)"],
    antonyms: ["keines (none)"],
    lingueeTranslationsEn: [
      { term: "one", partOfSpeech: "det", frequencyTag: "", examples: [{ originalSentence: "Eines Morgens...", translatedSentence: "One morning..." }] }
    ],
    lingueeTranslationsEs: [
      { term: "un", partOfSpeech: "det", frequencyTag: "", examples: [{ originalSentence: "Eines Morgens...", translatedSentence: "Una mañana..." }] }
    ]
  },
  "morgens": {
    baseForm: "Morgen",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Genitive Masculine Singular (acting as temporal adverb)",
    grammaticalFormEs: "Genitivo Masculino Singular (usado como adverbio temporal)",
    definitionEn: "The time of morning or referring to happening in the mornings.",
    definitionEs: "El tiempo de la mañana o que ocurre regularmente por la mañana.",
    translationEn: "morning / in the morning",
    translationEs: "mañana / de la mañana",
    examples: [
      { sentence: "Eines Morgens kam er zu spät.", translationEn: "One morning he arrived late.", translationEs: "Una mañana llegó tarde." },
      { sentence: "Ich trinke morgens gerne Kaffee.", translationEn: "I like to drink coffee in the mornings.", translationEs: "Me gusta tomar café por las mañanas." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Genitive",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Früh (early)"],
    antonyms: ["abends (evenings)"],
    lingueeTranslationsEn: [
      { term: "morning", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Er arbeitet morgens.", translatedSentence: "He works in the morning." }] }
    ],
    lingueeTranslationsEs: [
      { term: "mañana", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er arbeitet morgens.", translatedSentence: "Él trabaja por la mañana." }] }
    ]
  },
  "aus": {
    baseForm: "aus",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition requiring the Dative case",
    grammaticalFormEs: "Preposición que rige el caso Dativo",
    definitionEn: "Indicates origin, source, or movement out of a space.",
    definitionEs: "Indica origen o procedencia de un espacio o material.",
    translationEn: "out of / from",
    translationEs: "de / fuera de",
    examples: [
      { sentence: "Er kam aus dem Haus.", translationEn: "He came out of the house.", translationEs: "Él salió de la casa." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Dative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["von (from)", "heraus (outward)"],
    antonyms: ["in (into)"],
    lingueeTranslationsEn: [
      { term: "from", partOfSpeech: "prep", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich komme aus Deutschland.", translatedSentence: "I am from Germany." }] }
    ],
    lingueeTranslationsEs: [
      { term: "de", partOfSpeech: "prep", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich komme aus Deutschland.", translatedSentence: "Soy de Alemania." }] }
    ]
  },
  "unruhigen": {
    baseForm: "unruhig",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Dative Plural, Weak Inflection",
    grammaticalFormEs: "Dativo Plural, Flexión Débil",
    definitionEn: "Characterized by a lack of peace, rest, or quietness; agitated.",
    definitionEs: "Caracterizado por la falta de paz, descanso o tranquilidad; agitado.",
    translationEn: "restless / troubled / anxious",
    translationEs: "inquieto / intranquilo / agitado",
    examples: [
      { sentence: "Nach unruhigen Träumen erwachte er.", translationEn: "After restless dreams he woke up.", translationEs: "Después de sueños inquietos se despertó." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "pl.",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["nervös (nervous)", "hastig (hurried)"],
    antonyms: ["ruhig (calm)", "friedlich (peaceful)"],
    lingueeTranslationsEn: [
      { term: "restless", partOfSpeech: "adj", frequencyTag: "(often used)", examples: [{ originalSentence: "Er hatte einen unruhigen Schlaf.", translatedSentence: "He had a restless sleep." }] }
    ],
    lingueeTranslationsEs: [
      { term: "inquieto", partOfSpeech: "adj", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er hatte einen unruhigen Schlaf.", translatedSentence: "Tuvo un sueño inquieto." }] }
    ]
  },
  "träumen": {
    baseForm: "Traum",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Dative Plural (with typical plural -en ending)",
    grammaticalFormEs: "Dativo Plural (con la terminación clásica de dativo plural -en)",
    definitionEn: "Mental images or thoughts happening during sleep.",
    definitionEs: "Sucesión de imágenes y pensamientos de la mente durante el sueño.",
    translationEn: "dreams",
    translationEs: "sueños",
    examples: [
      { sentence: "Sie spricht in ihren Träumen.", translationEn: "She speaks in her dreams.", translationEs: "Ella habla en sus sueños." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "pl.",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Wunschträume (daydreams)"],
    antonyms: ["Realität (reality)"],
    lingueeTranslationsEn: [
      { term: "dreams", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Träume können wahr werden.", translatedSentence: "Dreams can come true." }] }
    ],
    lingueeTranslationsEs: [
      { term: "sueños", partOfSpeech: "m", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Träume können wahr werden.", translatedSentence: "Los sueños pueden hacerse realidad." }] }
    ]
  },
  "erwachte": {
    baseForm: "erwachen",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Simple Past)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Pasado Simple)",
    definitionEn: "Woke up from a state of sleep or unconsciousness.",
    definitionEs: "Despertarse del estado de sueño o inconsciencia.",
    translationEn: "woke up / awakened",
    translationEs: "se despertó / despertó",
    examples: [
      { sentence: "Er erwachte sehr früh.", translationEn: "He woke up very early.", translationEs: "Él se despertó muy temprano." }
    ],
    verbDetails: { isVerb: true, partizipII: "erwacht", preterite: "erwachte", auxiliary: "sein" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "inseparable",
    synonyms: ["aufwachen (wake up)"],
    antonyms: ["einschlafen (fall asleep)"],
    lingueeTranslationsEn: [
      { term: "wake up", partOfSpeech: "v", frequencyTag: "(often used)", examples: [{ originalSentence: "Er erwachte vom Lärm.", translatedSentence: "He woke up from the noise." }] }
    ],
    lingueeTranslationsEs: [
      { term: "despertar", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er erwachte vom Lärm.", translatedSentence: "Se despertó por el ruido." }] }
    ]
  },
  "fand": {
    baseForm: "finden",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Irregular)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Irregular)",
    definitionEn: "Located or discovered something, or perceived oneself in a state.",
    definitionEs: "Localizó o descubrió algo, o se percibió a sí mismo en un estado.",
    translationEn: "found",
    translationEs: "encontró",
    examples: [
      { sentence: "Er fand seine Schlüssel.", translationEn: "He found his keys.", translationEs: "Encontró sus llaves." }
    ],
    verbDetails: { isVerb: true, partizipII: "gefunden", preterite: "fand", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["entdecken (discover)"],
    antonyms: ["verlieren (lose)"],
    lingueeTranslationsEn: [
      { term: "find", partOfSpeech: "v", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich hoffe, ich finde es.", translatedSentence: "I hope I find it." }] }
    ],
    lingueeTranslationsEs: [
      { term: "encontrar", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich hoffe, ich finde es.", translatedSentence: "Espero encontrarlo." }] }
    ]
  },
  "er": {
    baseForm: "er",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "Third-Person Singular Nominative Masculine",
    grammaticalFormEs: "Tercera Persona Singular Nominativo Masculino",
    definitionEn: "Personal pronoun used to refer to a male person or masculine noun.",
    definitionEs: "Pronombre personal para referirse a un hombre o sustantivo masculino.",
    translationEn: "he",
    translationEs: "él",
    examples: [
      { sentence: "Er arbeitet in einem Büro.", translationEn: "He works in an office.", translationEs: "Él trabaja en una oficina." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Nominative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: ["sie (she)"],
    lingueeTranslationsEn: [
      { term: "he", partOfSpeech: "pron", frequencyTag: "(often used)", examples: [{ originalSentence: "Er ist nett.", translatedSentence: "He is nice." }] }
    ],
    lingueeTranslationsEs: [
      { term: "él", partOfSpeech: "pron", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er ist nett.", translatedSentence: "Él es simpático." }] }
    ]
  },
  "sich": {
    baseForm: "sich",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "Reflexive Pronoun (Accusative/Dative)",
    grammaticalFormEs: "Pronombre Reflexivo (Acusativo/Dativo)",
    definitionEn: "Reflexive pronoun representing back to the subject (himself, herself, itself, themselves).",
    definitionEs: "Pronombre reflexivo que refiere de vuelta al sujeto de la acción.",
    translationEn: "himself / itself / oneself",
    translationEs: "se / a sí mismo",
    examples: [
      { sentence: "Er wäscht sich.", translationEn: "He washes himself.", translationEs: "Él se lava." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Accusative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "in": {
    baseForm: "in",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Two-way preposition (Wechselpräposition)",
    grammaticalFormEs: "Preposición de doble sentido (Wechselpräposition)",
    definitionEn: "Indicates position inside (requires Dative) or movement into (requires Accusative).",
    definitionEs: "Indica ubicación física (Dativo) o movimiento de entrada (Acusativo).",
    translationEn: "in / inside",
    translationEs: "en / dentro de",
    examples: [
      { sentence: "In seinem Bett.", translationEn: "In his bed (location: Dative).", translationEs: "En su cama (ubicación: Dativo)." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Dative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["im (in the)"],
    antonyms: ["aus (out of)"],
    lingueeTranslationsEn: [
      { term: "in", partOfSpeech: "prep", frequencyTag: "(often used)", examples: [{ originalSentence: "Er schläft in der Nacht.", translatedSentence: "He sleeps in the night." }] }
    ],
    lingueeTranslationsEs: [
      { term: "en", partOfSpeech: "prep", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er schläft in der Nacht.", translatedSentence: "Él duerme por la noche." }] }
    ]
  },
  "seinem": {
    baseForm: "sein",
    partOfSpeechEn: "Determiner / Possessive Pronoun",
    partOfSpeechEs: "Determinante / Pronombre Posesivo",
    grammaticalFormEn: "Dative Masculine/Neuter Singular",
    grammaticalFormEs: "Dativo Masculino/Neutro Singular",
    definitionEn: "Possessive determiner indicating belonging or ownership to a male subject.",
    definitionEs: "Determinante posesivo que indica pertenencia a un sujeto masculino.",
    translationEn: "his / its",
    translationEs: "su (de él)",
    examples: [
      { sentence: "Er schläft in seinem Bett.", translationEn: "He sleeps in his bed.", translationEs: "Él duerme en su cama." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["ihrem (her)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "his", partOfSpeech: "det", frequencyTag: "(often used)", examples: [{ originalSentence: "Das ist in seinem Haus.", translatedSentence: "That's inside his house." }] }
    ],
    lingueeTranslationsEs: [
      { term: "su", partOfSpeech: "det", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Das ist in seinem Haus.", translatedSentence: "Eso es dentro de su casa." }] }
    ]
  },
  "bett": {
    baseForm: "Bett",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Dative Neuter Singular",
    grammaticalFormEs: "Dativo Neutro Singular",
    definitionEn: "A piece of furniture used for sleep and rest.",
    definitionEs: "Mueble que se usa para dormir y descansar.",
    translationEn: "bed",
    translationEs: "cama",
    examples: [
      { sentence: "Das Bett ist sehr weich.", translationEn: "The bed is very soft.", translationEs: "La cama es muy suave." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Lager (couch/berth)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "bed", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich gehe ins Bett.", translatedSentence: "I am going to bed." }] }
    ],
    lingueeTranslationsEs: [
      { term: "cama", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich gehe ins Bett.", translatedSentence: "Voy a la cama." }] }
    ]
  },
  "zu": {
    baseForm: "zu",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition requiring the Dative case",
    grammaticalFormEs: "Preposición que requiere caso Dativo",
    definitionEn: "Indicates movement towards, change of state, or purpose.",
    definitionEs: "Indica dirección, transformación o propósito.",
    translationEn: "to / for / into",
    translationEs: "a / hacia / en",
    examples: [
      { sentence: "Er wird zu einem Ungeziefer.", translationEn: "He transforms into a vermin.", translationEs: "Él se transforma en un bicho." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Dative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["nach (to)"],
    antonyms: ["von (from)"],
    lingueeTranslationsEn: [
      { term: "to", partOfSpeech: "prep", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich fahre zu meiner Mutter.", translatedSentence: "I travel to my mother." }] }
    ],
    lingueeTranslationsEs: [
      { term: "a", partOfSpeech: "prep", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich fahre zu meiner Mutter.", translatedSentence: "Voy a casa de mi madre." }] }
    ]
  },
  "einem": {
    baseForm: "ein",
    partOfSpeechEn: "Determiner / Indefinite Article",
    partOfSpeechEs: "Determinante / Artículo Indefinido",
    grammaticalFormEn: "Dative Neuter/Masculine Singular",
    grammaticalFormEs: "Dativo Neutro/Masculino Singular",
    definitionEn: "Indefinite article showing dative case.",
    definitionEs: "Artículo indefinido declinado en caso dativo singular.",
    translationEn: "a / an",
    translationEs: "un",
    examples: [
      { sentence: "Er spricht mit einem Freund.", translationEn: "He speaks with a friend.", translationEs: "Él habla con un amigo." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "ungeheuren": {
    baseForm: "ungeheuer",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Dative Neuter Singular, Weak Inflection",
    grammaticalFormEs: "Dativo Neutro Singular, Flexión Débil",
    definitionEn: "Immense, vast, monstrous, extremely large or shocking.",
    definitionEs: "Inmenso, enorme, descomunal, monstruoso.",
    translationEn: "monstrous / huge / colossal",
    translationEs: "monstruoso / enorme / colosal",
    examples: [
      { sentence: "Er verwandelte sich in ein ungeheures Wesen.", translationEn: "He transformed into a monstrous being.", translationEs: "Se transformó en un ser monstruoso." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["riesig (huge)", "gigantisch (gigantic)"],
    antonyms: ["winzig (tiny)", "klein (small)"],
    lingueeTranslationsEn: [
      { term: "huge", partOfSpeech: "adj", frequencyTag: "(often used)", examples: [{ originalSentence: "Es war ein ungeheurer Schrecken.", translatedSentence: "It was a huge shock." }] }
    ],
    lingueeTranslationsEs: [
      { term: "enorme", partOfSpeech: "adj", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Es war ein ungeheurer Schrecken.", translatedSentence: "Fue un susto enorme." }] }
    ]
  },
  "ungeziefer": {
    baseForm: "Ungeziefer",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Dative Neuter Singular (Uncountable)",
    grammaticalFormEs: "Dativo Neutro Singular (No contable)",
    definitionEn: "Insects or small animals that are harmful or annoying (vermin, pest, bug).",
    definitionEs: "Bicho, insecto molesto, parásitos o alimaña nociva.",
    translationEn: "vermin / bug / insect pest",
    translationEs: "bicho / alimaña / parásito",
    examples: [
      { sentence: "Er fand sich zu einem ungeheuren Ungeziefer verwandelt.", translationEn: "He found himself transformed into a monstrous vermin.", translationEs: "Se encontró transformado en una alimaña monstruosa." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Schädling (pest)", "Käfer (beetle)"],
    antonyms: ["N/A"],
    lingueeTranslationsEn: [
      { term: "vermin", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Das Zimmer war frei von Ungeziefer.", translatedSentence: "The room was free of vermin." }] }
    ],
    lingueeTranslationsEs: [
      { term: "bicho", partOfSpeech: "m", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Das Zimmer war frei von Ungeziefer.", translatedSentence: "La habitación estaba libre de bichos." }] }
    ]
  },
  "verwandelt": {
    baseForm: "verwandeln",
    partOfSpeechEn: "Verb (used as participial adjective)",
    partOfSpeechEs: "Verbo (usado como adjetivo participial)",
    grammaticalFormEn: "Partizip II (Past Participle)",
    grammaticalFormEs: "Partizip II (Participio Pasado)",
    definitionEn: "Changed completely in form, appearance, or nature.",
    definitionEs: "Cambiado completamente de forma, apariencia o naturaleza; transformado.",
    translationEn: "transformed / disguised",
    translationEs: "transformado / convertido",
    examples: [
      { sentence: "Er hat das Zimmer verwandelt.", translationEn: "He has transformed the room.", translationEs: "Él ha transformado la habitación." }
    ],
    verbDetails: { isVerb: true, partizipII: "verwandelt", preterite: "verwandelte", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "inseparable",
    synonyms: ["verändert (changed)", "transformiert (transformed)"],
    antonyms: ["bewahrt (preserved)"],
    lingueeTranslationsEn: [
      { term: "transformed", partOfSpeech: "adj", frequencyTag: "(often used)", examples: [{ originalSentence: "Er sah verwandelt aus.", translatedSentence: "He looked transformed." }] }
    ],
    lingueeTranslationsEs: [
      { term: "transformado", partOfSpeech: "adj", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Er sah verwandelt aus.", translatedSentence: "Se veía transformado." }] }
    ]
  },
  "lag": {
    baseForm: "liegen",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Irregular)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Irregular)",
    definitionEn: "Was situated in a flat, horizontal position on a surface.",
    definitionEs: "Estaba situado en posición horizontal sobre una superficie.",
    translationEn: "lay / was resting",
    translationEs: "yacía / estaba acostado",
    examples: [
      { sentence: "Er lag stundenlang wach.", translationEn: "He lay awake for hours.", translationEs: "Yacía despierto durante horas." }
    ],
    verbDetails: { isVerb: true, partizipII: "gelegen", preterite: "lag", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["ruhte (rested)"],
    antonyms: ["stand (stood)"],
    lingueeTranslationsEn: [
      { term: "lie", partOfSpeech: "v", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich liege am Strand.", translatedSentence: "I lie on the beach." }] }
    ],
    lingueeTranslationsEs: [
      { term: "acostarse", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich liege am Strand.", translatedSentence: "Me acuesto en la playa." }] }
    ]
  },
  "auf": {
    baseForm: "auf",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Two-way preposition (Wechselpräposition)",
    grammaticalFormEs: "Preposición de doble sentido (Wechselpräposition)",
    definitionEn: "Indicates being on top of a horizontal surface (Dative location / Accusative direction).",
    definitionEs: "Indica contacto físico sobre una superficie horizontal.",
    translationEn: "on / upon",
    translationEs: "sobre / en",
    examples: [
      { sentence: "Das Buch liegt auf dem Tisch.", translationEn: "The book lies on the table.", translationEs: "El libro está sobre la mesa." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Dative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["über (over)"],
    antonyms: ["unter (under)"],
    lingueeTranslationsEn: [
      { term: "on", partOfSpeech: "prep", frequencyTag: "(often used)", examples: [{ originalSentence: "Auf dem Dach.", translatedSentence: "On the roof." }] }
    ],
    lingueeTranslationsEs: [
      { term: "en", partOfSpeech: "prep", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Auf dem Dach.", translatedSentence: "En el tejado." }] }
    ]
  },
  "panzerartig": {
    baseForm: "panzerartig",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Adverbial / Uninflected Adjective form",
    grammaticalFormEs: "Forma Adverbial / Adjetivo no flexionado",
    definitionEn: "Resembling armor, a protective shell, or biological protective plating.",
    definitionEs: "Semejante a una coraza, caparazón protector o armadura.",
    translationEn: "armor-like / shell-like",
    translationEs: "como una coraza / acorazado",
    examples: [
      { sentence: "Er hatte eine panzerartig feste Schale.", translationEn: "He had an armor-like strong shell.", translationEs: "Tenía un caparazón rígido como una coraza." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["schalenartig (shell-like)"],
    antonyms: ["weich (soft)"],
    lingueeTranslationsEn: [
      { term: "armor-like", partOfSpeech: "adj", frequencyTag: "", examples: [{ originalSentence: "Sein panzerartiger Rücken.", translatedSentence: "His armor-like back." }] }
    ],
    lingueeTranslationsEs: [
      { term: "acorazado", partOfSpeech: "adj", frequencyTag: "", examples: [{ originalSentence: "Sein panzerartiger Rücken.", translatedSentence: "Su espalda acorazada." }] }
    ]
  },
  "harten": {
    baseForm: "hart",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Dative Masculine Singular, Weak Inflection",
    grammaticalFormEs: "Dativo Masculino Singular, Flexión Débil",
    definitionEn: "Solid, firm, and resistant to pressure; not easily bent.",
    definitionEs: "Firme, sólido y resistente a la presión; rígido o difícil de deformar.",
    translationEn: "hard / tough",
    translationEs: "duro / rígido",
    examples: [
      { sentence: "Der Boden war sehr hart.", translationEn: "The ground was very hard.", translationEs: "El suelo estaba muy duro." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["fest (firm)", "starr (stiff)"],
    antonyms: ["weich (soft)", "zart (tender)"],
    lingueeTranslationsEn: [
      { term: "hard", partOfSpeech: "adj", frequencyTag: "(often used)", examples: [{ originalSentence: "Das Holz ist hart.", translatedSentence: "The wood is hard." }] }
    ],
    lingueeTranslationsEs: [
      { term: "duro", partOfSpeech: "adj", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Das Holz ist hart.", translatedSentence: "La madera es dura." }] }
    ]
  },
  "rücken": {
    baseForm: "Rücken",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Dative Masculine Singular (remains Rücken in plural too)",
    grammaticalFormEs: "Dativo Masculino Singular",
    definitionEn: "The posterior part of the human body from the neck to the end of the spine.",
    definitionEs: "Parte posterior del cuerpo humano o animal que va desde el cuello al final de la columna.",
    translationEn: "back",
    translationEs: "espalda / lomo",
    examples: [
      { sentence: "Er schläft auf dem Rücken.", translationEn: "He sleeps on his back.", translationEs: "Duerme sobre la espalda." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Hinterseite (backside)"],
    antonyms: ["Brust (chest)", "Bauch (belly)"],
    lingueeTranslationsEn: [
      { term: "back", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Your back should be straight.", translatedSentence: "Dein Rücken sollte gerade sein." }] }
    ],
    lingueeTranslationsEs: [
      { term: "espalda", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Tienes dolor de espalda.", translatedSentence: "Du hast Rückenschmerzen." }] }
    ]
  },
  "und": {
    baseForm: "und",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Coordinating conjunction",
    grammaticalFormEs: "Conjunción coordinante",
    definitionEn: "Used to connect words, phrases, or clauses.",
    definitionEs: "Une elementos gramaticales de la misma categoría.",
    translationEn: "and",
    translationEs: "y",
    examples: [
      { sentence: "Er sah den Hund und die Katze.", translationEn: "He saw the dog and the cat.", translationEs: "Vio al perro y al gato." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["sowie (as well as)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "and", partOfSpeech: "conj", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "y", partOfSpeech: "conj", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "sah": {
    baseForm: "sehen",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Irregular)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Irregular)",
    definitionEn: "Perceived with the eyes; looked at.",
    definitionEs: "Percibió con los ojos; miró.",
    translationEn: "saw / looked",
    translationEs: "vio / miraba",
    examples: [
      { sentence: "Er sah aus dem Fenster.", translationEn: "He looked out the window.", translationEs: "Él miró por la ventana." }
    ],
    verbDetails: { isVerb: true, partizipII: "gesehen", preterite: "sah", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["blickte (glanced)", "schaute (looked)"],
    antonyms: ["überhörte (ignored noise)"],
    lingueeTranslationsEn: [
      { term: "see", partOfSpeech: "v", frequencyTag: "(often used)", examples: [{ originalSentence: "Ich sehe dich.", translatedSentence: "I see you." }] }
    ],
    lingueeTranslationsEs: [
      { term: "ver", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Ich sehe dich.", translatedSentence: "Te veo." }] }
    ]
  },
  "wenn": {
    baseForm: "wenn",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Subordinating Conjunction",
    grammaticalFormEs: "Conjunción Subordinante",
    definitionEn: "Expresses a condition or a recurring time relation (if, whenever).",
    definitionEs: "Expresa una condición o coincidencia temporal (si, cuando).",
    translationEn: "if / when / whenever",
    translationEs: "si / cuando",
    examples: [
      { sentence: "Komm vorbei, wenn du Zeit hast.", translationEn: "Come over when you have time.", translationEs: "Ven cuando tengas tiempo." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["falls (in case)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "if", partOfSpeech: "conj", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "si", partOfSpeech: "conj", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "den": {
    baseForm: "der",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Accusative Masculine Singular or Dative Plural",
    grammaticalFormEs: "Acusativo Masculino Singular o Dativo Plural",
    definitionEn: "Definite article pointing to masculine noun in direct object/accusative position.",
    definitionEs: "Artículo definido para sustantivo masculino en objeto directo (Acusativo).",
    translationEn: "the",
    translationEs: "el / los",
    examples: [
      { sentence: "Er fragt den Lehrer.", translationEn: "He asks the teacher.", translationEs: "Él le pregunta al maestro." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "kopf": {
    baseForm: "Kopf",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Accusative Masculine Singular",
    grammaticalFormEs: "Acusativo Masculino Singular",
    definitionEn: "The upper part of the body containing the brain, eyes, and mouth.",
    definitionEs: "Parte superior del cuerpo que contiene el cerebro, ojos y boca.",
    translationEn: "head",
    translationEs: "cabeza",
    examples: [
      { sentence: "Er schüttelte den Kopf.", translationEn: "He shook his head.", translationEs: "Él sacudió la cabeza." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Haupt (head - majestic)"],
    antonyms: ["Fuß (foot)"],
    lingueeTranslationsEn: [
      { term: "head", partOfSpeech: "n", frequencyTag: "(often used)", examples: [{ originalSentence: "Keep your head warm.", translatedSentence: "Halte deinen Kopf warm." }] }
    ],
    lingueeTranslationsEs: [
      { term: "cabeza", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Me duele la cabeza.", translatedSentence: "Mein Kopf tut weh." }] }
    ]
  },
  "ein": {
    baseForm: "ein",
    partOfSpeechEn: "Determiner / Article / Adverb modifier",
    partOfSpeechEs: "Determinante / Artículo / Modificador adverbial",
    grammaticalFormEn: "Uninflected modifier (in phrase 'ein wenig')",
    grammaticalFormEs: "Modificador no declinado (en frase 'ein wenig' - un poco)",
    definitionEn: "Part of the adverbial phrase 'ein wenig' meaning 'a little' or 'slightly'.",
    definitionEs: "Parte de la frase adverbial 'ein wenig' que significa 'un poco'.",
    translationEn: "a / one",
    translationEs: "un / uno",
    examples: [
      { sentence: "Gib mir ein wenig Wasser.", translationEn: "Give me a little water.", translationEs: "Dame un poco de agua." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "wenig": {
    baseForm: "wenig",
    partOfSpeechEn: "Pronoun / Adverb",
    partOfSpeechEs: "Pronombre / Adverbio",
    grammaticalFormEn: "Uninflected quantitative adverb",
    grammaticalFormEs: "Adverbio cuantitativo no declinado",
    definitionEn: "Not much; small amount of something.",
    definitionEs: "Falta de cantidad; cantidad reducida de algo.",
    translationEn: "little / slightly / a bit",
    translationEs: "poco / un poco",
    examples: [
      { sentence: "Er schläft sehr wenig.", translationEn: "He sleeps very little.", translationEs: "Duerme muy poco." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["bisschen (bit)", "gering (minute)"],
    antonyms: ["viel (much)", "zahlreich (many)"],
    lingueeTranslationsEn: [
      { term: "little", partOfSpeech: "adv", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "poco", partOfSpeech: "adv", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "hob": {
    baseForm: "heben",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Irregular)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Irregular)",
    definitionEn: "Raised or lifted something upward.",
    definitionEs: "Elevó o alzó algo hacia arriba.",
    translationEn: "lifted / raised / elevated",
    translationEs: "alzó / levantó",
    examples: [
      { sentence: "Er hob das schwere Paket.", translationEn: "He lifted the heavy parcel.", translationEs: "Levantó el paquete pesado." }
    ],
    verbDetails: { isVerb: true, partizipII: "gehoben", preterite: "hob", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["aufheben (pick up)", "erhöhen (raise)"],
    antonyms: ["senken (lower)", "fallen (drop)"],
    lingueeTranslationsEn: [
      { term: "lift", partOfSpeech: "v", frequencyTag: "(often used)", examples: [{ originalSentence: "Raise your glass.", translatedSentence: "Heb dein Glas." }] }
    ],
    lingueeTranslationsEs: [
      { term: "levantar", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [{ originalSentence: "Levantó la mano.", translatedSentence: "Er hob die Hand." }] }
    ]
  },
  "seinen": {
    baseForm: "sein",
    partOfSpeechEn: "Determiner / Possessive Pronoun",
    partOfSpeechEs: "Determinante / Pronombre Posesivo",
    grammaticalFormEn: "Accusative Masculine Singular",
    grammaticalFormEs: "Acusativo Masculino Singular",
    definitionEn: "Possessive adjective indicating possession by a masculine subject of an accusative noun.",
    definitionEs: "Adjetivo posesivo para objeto directo (Acusativo) de género masculino.",
    translationEn: "his / its",
    translationEs: "su",
    examples: [
      { sentence: "Er suchte seinen Hund.", translationEn: "He looked for his dog.", translationEs: "Buscó a su perro." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "gewölbten": {
    baseForm: "gewölbt",
    partOfSpeechEn: "Adjective (participial adjective)",
    partOfSpeechEs: "Adjetivo (participio adjetivado)",
    grammaticalFormEn: "Accusative Masculine Singular, Weak Inflection",
    grammaticalFormEs: "Acusativo Masculino Singular, Flexión Débil",
    definitionEn: "Curved or domed outwards; arched.",
    definitionEs: "Curvado o abombado hacia afuera; arqueado.",
    translationEn: "arched / convex / domed",
    translationEs: "arqueado / convexo / curvo",
    examples: [
      { sentence: "Sie sah ein gewölbtes Dach.", translationEn: "She saw an arched roof.", translationEs: "Vio un techo arqueado." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["gebogen (bent)", "konvex (convex)"],
    antonyms: ["flach (flat)", "konkav (concave)"],
    lingueeTranslationsEn: [
      { term: "domed", partOfSpeech: "adj", frequencyTag: "", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "arqueado", partOfSpeech: "adj", frequencyTag: "", examples: [] }
    ]
  },
  "braunen": {
    baseForm: "braun",
    partOfSpeechEn: "Adjective (color)",
    partOfSpeechEs: "Adjetivo (color)",
    grammaticalFormEn: "Accusative Masculine Singular, Weak Inflection",
    grammaticalFormEs: "Acusativo Masculino Singular, Flexión Débil",
    definitionEn: "Of the color of wood, soil, or dark coffee.",
    definitionEs: "Del color de la madera o tierra húmeda.",
    translationEn: "brown",
    translationEs: "marrón / café",
    examples: [
      { sentence: "Ein brauner Hund.", translationEn: "A brown dog.", translationEs: "Un perro marrón." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["kastanienbraun (maroon)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "brown", partOfSpeech: "adj", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "marrón", partOfSpeech: "adj", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "von": {
    baseForm: "von",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition requiring the Dative case",
    grammaticalFormEs: "Preposición que rige el Dativo",
    definitionEn: "Indicates origin, cause, or agency (by, of, from).",
    definitionEs: "Indica posesión, origen o autoría (por, de).",
    translationEn: "by / of / from",
    translationEs: "por / de / desde",
    examples: [
      { sentence: "Das wurde von ihm gebaut.", translationEn: "That was built by him.", translationEs: "Eso fue construido por él." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "Dative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["aus (from)"],
    antonyms: ["zu (to)"],
    lingueeTranslationsEn: [
      { term: "by", partOfSpeech: "prep", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "por", partOfSpeech: "prep", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "bogenförmigen": {
    baseForm: "bogenförmig",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Dative Plural, Weak Inflection",
    grammaticalFormEs: "Dativo Plural, Flexión Débil",
    definitionEn: "Having the shape of an arch or a bow.",
    definitionEs: "Que tiene forma de arco o semicírculo.",
    translationEn: "arch-shaped / curved",
    translationEs: "en forma de arco / arqueado",
    examples: [
      { sentence: "Es hatte bogenförmige Muster.", translationEn: "It had arch-shaped patterns.", translationEs: "Tenía patrones en forma de arco." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "pl.",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["gewölbt (arched)"],
    antonyms: ["gerade (straight)"],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "versteifungen": {
    baseForm: "Versteifung",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Dative Plural",
    grammaticalFormEs: "Dativo Plural",
    definitionEn: "Rigid reinforcements, stiffening joints, or structural reinforcements.",
    definitionEs: "Refuerzo rígido, costuras o pliegues duros que dan estructura.",
    translationEn: "stiffeners / ridges / reinforcements",
    translationEs: "refuerzos / rigideces / nervaduras",
    examples: [
      { sentence: "Die Versteifungen halten die Form.", translationEn: "The stiffeners keep the shape.", translationEs: "Los refuerzos mantienen la forma." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "pl.",
    caseUsed: "Dative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Verstärkungen (reinforcements)"],
    antonyms: ["Lockerungen (loosenings)"],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "geteilten": {
    baseForm: "geteilt",
    partOfSpeechEn: "Adjective (participial)",
    partOfSpeechEs: "Adjetivo (participial)",
    grammaticalFormEn: "Accusative Masculine Singular, Weak Inflection",
    grammaticalFormEs: "Acusativo Masculino Singular, Flexión Débil",
    definitionEn: "Divided or partitioned into sections.",
    definitionEs: "Dividido o fraccionado en secciones.",
    translationEn: "divided / partitioned",
    translationEs: "dividido",
    examples: [
      { sentence: "Sein geteilter Bauch.", translationEn: "His divided abdomen.", translationEs: "Su abdomen dividido." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["separiert (separated)"],
    antonyms: ["vereint (united)", "ganz (whole)"],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "bauch": {
    baseForm: "Bauch",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Accusative Masculine Singular",
    grammaticalFormEs: "Acusativo Masculino Singular",
    definitionEn: "The front part of the body containing the stomach; abdomen.",
    definitionEs: "La cavidad abdominal, estómago o vientre.",
    translationEn: "abdomen / belly / stomach",
    translationEs: "abdomen / vientre / estómago",
    examples: [
      { sentence: "Er lag auf dem Rücken und sah seinen Bauch.", translationEn: "He lay on his back and saw his abdomen.", translationEs: "Yacía de espaldas y vio su vientre." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Magen (stomach)", "Unterleib (abdomen)"],
    antonyms: ["Rücken (back)"],
    lingueeTranslationsEn: [
      { term: "belly", partOfSpeech: "n", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "barriga", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "ist": {
    baseForm: "sein",
    partOfSpeechEn: "Verb / Copula",
    partOfSpeechEs: "Verbo / Cópula",
    grammaticalFormEn: "Third-Person Singular Present Indicative",
    grammaticalFormEs: "Tercera Persona Singular del Presente de Indicativo",
    definitionEn: "To exist or have a specified quality (auxiliary or state linking).",
    definitionEs: "Existir o poseer una cualidad (ser o estar).",
    translationEn: "is",
    translationEs: "es / está",
    examples: [
      { sentence: "Das Haus ist rot.", translationEn: "The house is red.", translationEs: "La casa es roja." }
    ],
    verbDetails: { isVerb: true, partizipII: "gewesen", preterite: "war", auxiliary: "sein" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "be", partOfSpeech: "v", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "ser", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "gestern": {
    baseForm: "gestern",
    partOfSpeechEn: "Adverb",
    partOfSpeechEs: "Adverbio",
    grammaticalFormEn: "Temporal adverb",
    grammaticalFormEs: "Adverbio de tiempo",
    definitionEn: "On the day preceding today.",
    definitionEs: "En el día anterior al de hoy.",
    translationEn: "yesterday",
    translationEs: "ayer",
    examples: [
      { sentence: "Er kam gestern zu spät.", translationEn: "He came late yesterday.", translationEs: "Ayer llegó tarde." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: [],
    antonyms: ["heute (today)"],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "spät": {
    baseForm: "spät",
    partOfSpeechEn: "Adjective / Adverb",
    partOfSpeechEs: "Adjetivo / Adverbio",
    grammaticalFormEn: "Adverbial modifier / base positive form",
    grammaticalFormEs: "Modificador adverbial / forma base positiva",
    definitionEn: "Happening or arriving after the expected or usual time.",
    definitionEs: "Que ocurre después del tiempo establecido u ordinario.",
    translationEn: "late",
    translationEs: "tarde",
    examples: [
      { sentence: "Es ist schon spät.", translationEn: "It is already late.", translationEs: "Ya es tarde." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["verspätet (delayed)"],
    antonyms: ["früh (early)"],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "ins": {
    baseForm: "in das",
    partOfSpeechEn: "Preposition contraction",
    partOfSpeechEs: "Contracción de preposición",
    grammaticalFormEn: "Contraction of 'in' + neuter accusative article 'das'",
    grammaticalFormEs: "Contracción de 'in' con artículo neutro acusativo 'das'",
    definitionEn: "Shortening of 'in das' meaning 'into' a neuter noun showing movement.",
    definitionEs: "Contraste de 'in das' que denota movimiento hacia el interior.",
    translationEn: "into the",
    translationEs: "al / dentro del",
    examples: [
      { sentence: "Er geht ins Büro.", translationEn: "He goes into the office.", translationEs: "Él va a la oficina." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Accusative",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["in das"],
    antonyms: [],
    lingueeTranslationsEn: [],
    lingueeTranslationsEs: []
  },
  "büro": {
    baseForm: "Büro",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Accusative Neuter Singular",
    grammaticalFormEs: "Acusativo Neutro Singular",
    definitionEn: "A room, set of rooms, or building where business or work is conducted.",
    definitionEs: "Lugar de trabajo administrativo, departamento o despacho.",
    translationEn: "office / workplace",
    translationEs: "oficina / despacho",
    examples: [
      { sentence: "Sie arbeitet in einem Büro.", translationEn: "She works in an office.", translationEs: "Ella trabaja en una oficina." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "n",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Arbeitszimmer (study)", "Kanzlei (chancery)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "office", partOfSpeech: "n", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "oficina", partOfSpeech: "f", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "gekommen": {
    baseForm: "kommen",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Partizip II (Past Participle of irregular verb)",
    grammaticalFormEs: "Partizip II (Participio Pasado de verbo irregular)",
    definitionEn: "Arrived or moved towards a place.",
    definitionEs: "Llegado o aproximado a un lugar determinado.",
    translationEn: "come / arrived",
    translationEs: "venido / llegado",
    examples: [
      { sentence: "Er ist pünktlich gekommen.", translationEn: "He came on time.", translationEs: "Él llegó puntual." }
    ],
    verbDetails: { isVerb: true, partizipII: "gekommen", preterite: "kam", auxiliary: "sein" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["eingetroffen (arrived)"],
    antonyms: ["gegangen (went)"],
    lingueeTranslationsEn: [
      { term: "come", partOfSpeech: "v", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "venir", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "weil": {
    baseForm: "weil",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Subordinating Conjunction (sends verb to end of clause)",
    grammaticalFormEs: "Conjunción Subordinante (envía el verbo conjugado al final de la frase)",
    definitionEn: "For the reason that; because.",
    definitionEs: "Para expresar la causa de un hecho; porque.",
    translationEn: "because",
    translationEs: "porque / ya que",
    examples: [
      { sentence: "Ich bleibe zu Hause, weil es regnet.", translationEn: "I stay at home because it is raining.", translationEs: "Me quedo en casa porque está lloviendo." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "N/A",
    isSeparable: "N/A",
    synonyms: ["da (since)", "denn (for/because)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "because", partOfSpeech: "conj", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "porque", partOfSpeech: "conj", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "zug": {
    baseForm: "Zug",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Accusative Masculine Singular",
    grammaticalFormEs: "Acusativo Masculino Singular",
    definitionEn: "A series of connected railway carriages or wagons moved by a locomotive.",
    definitionEs: "Vehículo de transporte sobre rieles propulsado por una locomotora; tren.",
    translationEn: "train",
    translationEs: "tren",
    examples: [
      { sentence: "Der Zug hatte Verspätung.", translationEn: "The train was delayed.", translationEs: "El tren venía con retraso." }
    ],
    verbDetails: { isVerb: false, partizipII: "N/A", preterite: "N/A", auxiliary: "N/A" },
    genderAndNumber: "m",
    caseUsed: "Accusative",
    regularity: "reg",
    isSeparable: "N/A",
    synonyms: ["Bahn (railway)", "Eisenbahn (railroad)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "train", partOfSpeech: "n", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "tren", partOfSpeech: "m", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "verpasst": {
    baseForm: "verpassen",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Partizip II (Past Participle)",
    grammaticalFormEs: "Partizip II (Participio Pasado)",
    definitionEn: "Failed to catch or meet someone/something, or missed an opportunity.",
    definitionEs: "Perdió una oportunidad, un tren, un vuelo o un encuentro.",
    translationEn: "missed",
    translationEs: "perdió / desaprovechó",
    examples: [
      { sentence: "Er hat den letzten Zug verpasst.", translationEn: "He missed the last train.", translationEs: "Perdió el último tren." }
    ],
    verbDetails: { isVerb: true, partizipII: "verpasst", preterite: "verpasste", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "reg",
    isSeparable: "inseparable",
    synonyms: ["versäumt (neglected/missed)"],
    antonyms: ["erwischt (caught)"],
    lingueeTranslationsEn: [
      { term: "miss", partOfSpeech: "v", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "perder", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [] }
    ]
  },
  "hatte": {
    baseForm: "haben",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Singular Preterite (Past)",
    grammaticalFormEs: "Tercera Persona Singular del Pretérito (Pasado)",
    definitionEn: "Possessed or experienced something, or used as pluperfect auxiliary.",
    definitionEs: "Poseía o experimentaba, o se usaba como auxiliar de pluscuamperfecto.",
    translationEn: "had",
    translationEs: "había / tenía",
    examples: [
      { sentence: "Er hatte ein großes Haus.", translationEn: "He had a large house.", translationEs: "Tenía una casa grande." }
    ],
    verbDetails: { isVerb: true, partizipII: "gehabt", preterite: "hatte", auxiliary: "haben" },
    genderAndNumber: "N/A",
    caseUsed: "N/A",
    regularity: "irreg",
    isSeparable: "inseparable",
    synonyms: ["besaß (possessed)"],
    antonyms: [],
    lingueeTranslationsEn: [
      { term: "had", partOfSpeech: "v", frequencyTag: "(often used)", examples: [] }
    ],
    lingueeTranslationsEs: [
      { term: "tenía", partOfSpeech: "v", frequencyTag: "(muy usado)", examples: [] }
    ]
  }
};
