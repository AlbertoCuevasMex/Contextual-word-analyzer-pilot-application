import { WordAnalysis, LingueeTranslation } from "../types";

export const italianLexicon: Record<string, any> = {
  "il": {
    baseForm: "il",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Masculine Singular",
    grammaticalFormEs: "Masculino Singular",
    definitionEn: "Definite article for masculine singular nouns starting with consonants.",
    definitionEs: "Artículo definido para sustantivo masculino singular que empieza con consonante.",
    translationEn: "the",
    translationEs: "el",
    examples: [
      { sentence: "Il treno parte adesso.", translationEn: "The train departs now.", translationEs: "El tren sale ahora." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m"
  },
  "treno": {
    baseForm: "treno",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Singular",
    grammaticalFormEs: "Masculino Singular",
    definitionEn: "A series of connected mechanical carriages on a rail track.",
    definitionEs: "Medio de transporte sobre rieles mecánicos; tren.",
    translationEn: "train",
    translationEs: "tren",
    examples: [
      { sentence: "Il treno viaggia molto veloce.", translationEn: "The train travels very fast.", translationEs: "El tren viaja muy rápido." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m",
    regularity: "reg",
    synonyms: ["convoglio (convoy)"],
    antonyms: []
  },
  "ad": {
    baseForm: "a",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Preposition 'a' with euphonic -d before vowels",
    grammaticalFormEs: "La preposición 'a' con -d eufónica antes de vocal",
    definitionEn: "Euphonic spelling of the preposition 'a' (to/at) used to prevent vowel hiatus.",
    definitionEs: "Variante de la preposición 'a' para evitar la cacofonía antes de vocal.",
    translationEn: "at / to / with",
    translationEs: "a / con",
    examples: [
      { sentence: "Ad alta velocità.", translationEn: "At high speed.", translationEs: "A alta velocidad." }
    ],
    verbDetails: { isVerb: false }
  },
  "alta": {
    baseForm: "alto",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "High; extending far upwards or having a great magnitude.",
    definitionEs: "Elevado; de gran estatura o magnitud (femenino).",
    translationEn: "high / tall",
    translationEs: "alta / elevada",
    examples: [
      { sentence: "Una montagna molto alta.", translationEn: "A very high mountain.", translationEs: "Una montaña muy alta." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["elevata (elevated)"],
    antonyms: ["bassa (low)"]
  },
  "velocità": {
    baseForm: "velocità",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular (Invariable in plural)",
    grammaticalFormEs: "Femenino Singular (Invariable en plural)",
    definitionEn: "The rate at which someone or something moves (speed).",
    definitionEs: "Rapidez o velocidad de desplazamiento.",
    translationEn: "speed / velocity",
    translationEs: "velocidad / rapidez",
    examples: [
      { sentence: "La velocità della macchina è incredibile.", translationEn: "The speed of the car is incredible.", translationEs: "La velocidad de coche es increíble." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["rapidità (rapidity)"],
    antonyms: ["lentezza (slowness)"]
  },
  "è": {
    baseForm: "essere",
    partOfSpeechEn: "Verb / Copula",
    partOfSpeechEs: "Verbo / Cópula",
    grammaticalFormEn: "Third-Person Singular Present Indicative (with grave accent)",
    grammaticalFormEs: "Tercera Persona Singular del Presente de Indicativo",
    definitionEn: "Is; exists or acts as auxiliary for passive voice / verbs of motion.",
    definitionEs: "Es o está (también auxiliar para verbos de movimiento en tiempos compuestos).",
    translationEn: "is / has (as motion auxiliary)",
    translationEs: "es / está / ha (como auxiliar)",
    examples: [
      { sentence: "Il treno è arrivato.", translationEn: "The train has arrived.", translationEs: "El tren ha llegado." }
    ],
    verbDetails: { isVerb: true, partizipII: "stato", preterite: "fu", auxiliary: "essere" },
    regularity: "irreg"
  },
  "arrivato": {
    baseForm: "arrivare",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Past Participle, Masculine Singular",
    grammaticalFormEs: "Participio Pasado, Masculino Singular",
    definitionEn: "Reached a destination; arrived.",
    definitionEs: "Llegado a una meta o destino.",
    translationEn: "arrived / reached",
    translationEs: "llegado",
    examples: [
      { sentence: "L'ospite è arrivato presto.", translationEn: "The guest arrived early.", translationEs: "El huésped llegó temprano." }
    ],
    verbDetails: { isVerb: true, partizipII: "arrivato", preterite: "arrivò", auxiliary: "essere" },
    genderAndNumber: "m",
    regularity: "reg"
  },
  "in": {
    baseForm: "in",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Simple preposition",
    grammaticalFormEs: "Preposición simple",
    definitionEn: "Used to describe state, location, or manner (in, into, inside).",
    definitionEs: "Indica estado, ubicación, modo o modo de transporte; en.",
    translationEn: "in / on / into",
    translationEs: "en / por",
    examples: [
      { sentence: "In perfetto orario.", translationEn: "In perfect time (on schedule).", translationEs: "En perfecto horario (puntual)." }
    ],
    verbDetails: { isVerb: false }
  },
  "perfetto": {
    baseForm: "perfetto",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Masculine Singular",
    grammaticalFormEs: "Masculino Singular",
    definitionEn: "Having all the required elements; flawless or complete.",
    definitionEs: "Que reúne todas las condiciones ideales; impecable o completo.",
    translationEn: "perfect / flawless",
    translationEs: "perfecto / impecable",
    examples: [
      { sentence: "Questo piano è perfetto.", translationEn: "This plan is perfect.", translationEs: "Este plan es perfecto." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m",
    regularity: "reg",
    synonyms: ["eccellente (excellent)"],
    antonyms: ["imperfetto (imperfect)"]
  },
  "orario": {
    baseForm: "orario",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Singular (also acts as adjective meaning hourly)",
    grammaticalFormEs: "Masculino Singular (también actúa como adjetivo horario)",
    definitionEn: "Schedule or specific registered time; punctuality.",
    definitionEs: "Horario, momento fijado de antemano o puntualidad.",
    translationEn: "time / schedule / on time",
    translationEs: "horario / puntualidad",
    examples: [
      { sentence: "Controlliamo l'orario dei treni.", translationEn: "Let's check the train schedule.", translationEs: "Revisemos el horario del tren." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "m",
    regularity: "reg",
    synonyms: ["programma (schedule)"]
  },
  "alla": {
    baseForm: "a la",
    partOfSpeechEn: "Preposition contraction",
    partOfSpeechEs: "Contracción de preposición",
    grammaticalFormEn: "Contraction of 'a' + feminine article 'la'",
    grammaticalFormEs: "Contracción articulada de 'a' (a/en) + 'la'",
    definitionEn: "At the / to the (feminine singular combination).",
    definitionEs: "A la / en la (caso femenino singular articulado).",
    translationEn: "at the / to the",
    translationEs: "a la / en la",
    examples: [
      { sentence: "Arrivato alla stazione.", translationEn: "Arrived at the station.", translationEs: "Llegó a la estación." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f"
  },
  "stazione": {
    baseForm: "stazione",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "A stopping place on a railway line where passengers board trains.",
    definitionEs: "Parada ferroviaria o terminal de transportes; estación.",
    translationEn: "station / stop",
    translationEs: "estación / terminal",
    examples: [
      { sentence: "La stazione è affollata.", translationEn: "The station is crowded.", translationEs: "La estación está llena de gente." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["fermata (stop)"]
  },
  "centrale": {
    baseForm: "centrale",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Feminine/Masculine Singular (Invariable ending in -e)",
    grammaticalFormEs: "Femenino/Masculino Singular (Invariable acabado en -e)",
    definitionEn: "Located in the center or main part of an area.",
    definitionEs: "Situado en el centro o de máxima importancia; principal.",
    translationEn: "central / main",
    translationEs: "central / principal",
    examples: [
      { sentence: "La piazza centrale di Milano.", translationEn: "The central square of Milan.", translationEs: "La plaza central de Milán." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["principale (main)"],
    antonyms: ["periferica (peripheral)"]
  },
  "di": {
    baseForm: "di",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Simple preposition",
    grammaticalFormEs: "Preposición simple",
    definitionEn: "Expresses possession, material, or origin (of, from).",
    definitionEs: "Expresa posesión, origen, material o autoría (de).",
    translationEn: "of / from",
    translationEs: "de",
    examples: [
      { sentence: "La città di Milano.", translationEn: "The city of Milan.", translationEs: "La ciudad de Milán." }
    ],
    verbDetails: { isVerb: false }
  },
  "milano": {
    baseForm: "Milano",
    partOfSpeechEn: "Proper Noun",
    partOfSpeechEs: "Nombre Propio",
    grammaticalFormEn: "Feminine Singular (Invariable noun)",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "The capital city of the Lombardy region in northern Italy.",
    definitionEs: "Gran ciudad del norte de Italia, capital de Lombardía.",
    translationEn: "Milan",
    translationEs: "Milán",
    examples: [],
    verbDetails: { isVerb: false },
    genderAndNumber: "f"
  },
  "molti": {
    baseForm: "molto",
    partOfSpeechEn: "Determiner / Adjective",
    partOfSpeechEs: "Determinante / Adjetivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Numerous; many singular units forming a big group.",
    definitionEs: "Que se presenta en abundancia; muchos.",
    translationEn: "many / numerous",
    translationEs: "muchos / abundantes",
    examples: [
      { sentence: "Molti studenti studiano l'italiano.", translationEn: "Many students study Italian.", translationEs: "Muchos estudiantes estudian italiano." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    synonyms: ["numerosi (numerous)"],
    antonyms: ["pochi (few)"]
  },
  "passeggeri": {
    baseForm: "passeggero",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "People traveling in a vehicle (train, plane, bus, etc.).",
    definitionEs: "Viajeros a bordo de un tren u otro vehículo.",
    translationEn: "passengers / travelers",
    translationEs: "pasajeros / viajeros",
    examples: [
      { sentence: "I passeggeri aspettano sul binario.", translationEn: "The passengers wait on the platform.", translationEs: "Los pasajeros esperan en el andén." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    synonyms: ["viaggiatori (travelers)"]
  },
  "hanno": {
    baseForm: "avere",
    partOfSpeechEn: "Verb / Auxiliary",
    partOfSpeechEs: "Verbo / Auxiliar",
    grammaticalFormEn: "Third-Person Plural Present Indicative",
    grammaticalFormEs: "Tercera Persona Plural del Presente de Indicativo",
    definitionEn: "They have; possess or auxiliary verb for past composite (passato prossimo).",
    definitionEs: "Ellos tienen o han (como auxiliar de tiempos compuestos).",
    translationEn: "have / they have",
    translationEs: "tienen / han",
    examples: [
      { sentence: "Hanno preso i loro posti.", translationEn: "They have taken their seats.", translationEs: "Ellos han tomado sus lugares." }
    ],
    verbDetails: { isVerb: true, partizipII: "avuto", preterite: "ebbero", auxiliary: "avere" },
    regularity: "irreg"
  },
  "preso": {
    baseForm: "prendere",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Past Participle (Irregular)",
    grammaticalFormEs: "Participio Pasado (Irregular)",
    definitionEn: "Taken or grabbed; captured physically or conceptually.",
    definitionEs: "Tomado, cogido o sujetado.",
    translationEn: "taken / grabbed",
    translationEs: "tomado / cogido",
    examples: [
      { sentence: "Ho preso il raffreddore.", translationEn: "I caught a cold.", translationEs: "He cogido un resfriado." }
    ],
    verbDetails: { isVerb: true, partizipII: "preso", preterite: "prese", auxiliary: "avere" },
    regularity: "irreg"
  },
  "i": {
    baseForm: "il",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Definite article for plural masculine nouns starting with general consonants.",
    definitionEs: "Artículo definido plural para nombres masculinos.",
    translationEn: "the",
    translationEs: "los",
    examples: [],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl."
  },
  "loro": {
    baseForm: "loro",
    partOfSpeechEn: "Determiner / Possessive",
    partOfSpeechEs: "Determinante / Posesivo",
    grammaticalFormEn: "Possessive Pronoun/Adjective (Invariable plural/singular)",
    grammaticalFormEs: "Pronombre/Adjetivo Posesivo (Invariable)",
    definitionEn: "Belonging to them; their.",
    definitionEs: "Que pertenece a ellos; su / sus.",
    translationEn: "their / theirs",
    translationEs: "sus / de ellos",
    examples: [
      { sentence: "I loro libri.", translationEn: "Their books.", translationEs: "Sus libros." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl."
  },
  "bagagli": {
    baseForm: "bagaglio",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Suitcases or suitcases and bags packed for a journey (luggage).",
    definitionEs: "Maletas y bolsas de equipaje preparadas para viajar.",
    translationEn: "luggage / baggage",
    translationEs: "equipaje / maletas",
    examples: [
      { sentence: "Portiamo i nostri bagagli.", translationEn: "We bring our luggage.", translationEs: "Traemos nuestro equipaje." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    synonyms: ["valigie (suitcases)"]
  },
  "fretta": {
    baseForm: "fretta",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular (often in 'in fretta')",
    grammaticalFormEs: "Femenino Singular (usado habitualmente en 'in fretta')",
    definitionEn: "Haste, urgency, or need to act quickly.",
    definitionEs: "Prisa, premura o urgencia por terminar algo.",
    translationEn: "haste / hurry / rush",
    translationEs: "prisa / premura",
    examples: [
      { sentence: "Non correre, non c'è fretta.", translationEn: "Don't run, there is no hurry.", translationEs: "No corras, no hay prisa." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["furia (fury/rush)"],
    antonyms: ["calma (calm / slowness)"]
  },
  "e": {
    baseForm: "e",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Coordinating Conjunction",
    grammaticalFormEs: "Conjunción coordinada",
    definitionEn: "Connects clauses or elements together.",
    definitionEs: "Nexo copulativo coordinante; y.",
    translationEn: "and",
    translationEs: "y",
    examples: [],
    verbDetails: { isVerb: false }
  },
  "si": {
    baseForm: "si",
    partOfSpeechEn: "Pronoun",
    partOfSpeechEs: "Pronombre",
    grammaticalFormEn: "Third-Person Plural/Singular Reflexive Pronoun",
    grammaticalFormEs: "Pronombre reflexivo de tercera persona",
    definitionEn: "Reflexive/impersonal pronoun representing back to subject.",
    definitionEs: "Pronombre reflexivo de tercera persona para referirse de vuelta a los sujetos.",
    translationEn: "themselves / each other",
    translationEs: "se",
    examples: [],
    verbDetails: { isVerb: false }
  },
  "sono": {
    baseForm: "essere",
    partOfSpeechEn: "Verb / Auxiliary",
    partOfSpeechEs: "Verbo / Auxiliar",
    grammaticalFormEn: "Third-Person Plural Present Indicative",
    grammaticalFormEs: "Tercera Persona Plural del Presente de Indicativo",
    definitionEn: "They are; exist or acting as composite auxiliary.",
    definitionEs: "Ellos son, están o han (auxiliar de movimiento pronominal compuesto).",
    translationEn: "are / have (auxiliary)",
    translationEs: "son / están / se han (auxiliar)",
    examples: [],
    verbDetails: { isVerb: true, partizipII: "stato", preterite: "furono", auxiliary: "essere" },
    regularity: "irreg"
  },
  "diretti": {
    baseForm: "dirigere",
    partOfSpeechEn: "Verb (used as participial adj)",
    partOfSpeechEs: "Verbo (participio copulativo)",
    grammaticalFormEn: "Past Participle, Masculine Plural (si sono diretti = they headed)",
    grammaticalFormEs: "Participio Pasado, Masculino Plural (del verbo dirigersi = se dirigieron)",
    definitionEn: "Headed towards or addressed; directed.",
    definitionEs: "Encaminados o enfocados en una dirección; dirigidos.",
    translationEn: "headed / directed / bound",
    translationEs: "dirigidos / encaminados",
    examples: [
      { sentence: "Erano diretti a Roma.", translationEn: "They were bound for Rome.", translationEs: "Estaban dirigidos hacia Roma." }
    ],
    verbDetails: { isVerb: true, partizipII: "diretto", preterite: "dirasse", auxiliary: "avere" },
    genderAndNumber: "pl.",
    regularity: "irreg"
  },
  "verso": {
    baseForm: "verso",
    partOfSpeechEn: "Preposition",
    partOfSpeechEs: "Preposición",
    grammaticalFormEn: "Simple preposition",
    grammaticalFormEs: "Preposición simple",
    definitionEn: "In the direction of; towards.",
    definitionEs: "Indica rumbos u orientación espacial o temporal; hacia.",
    translationEn: "towards / in direction of",
    translationEs: "hacia / en dirección a",
    examples: [
      { sentence: "Cammina verso la stazione.", translationEn: "He walks towards the station.", translationEs: "Camina hacia la estación." }
    ],
    verbDetails: { isVerb: false }
  },
  "uscita": {
    baseForm: "uscita",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Feminine Singular",
    grammaticalFormEs: "Femenino Singular",
    definitionEn: "The way out or departure point.",
    definitionEs: "Salida, pasaje o apertura para abandonar un recinto.",
    translationEn: "exit / departure / way out",
    translationEs: "salida",
    examples: [
      { sentence: "L'uscita di sicurezza è a sinistra.", translationEn: "The safety exit is on the left.", translationEs: "La salida de seguridad está a la izquierda." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["via d'uscita (way out)"],
    antonyms: ["entrata (entrance)"]
  },
  "principale": {
    baseForm: "principale",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Feminine/Masculine Singular (Invariable ending in -e)",
    grammaticalFormEs: "Femenino/Masculino Singular (Invariable acabado en -e)",
    definitionEn: "Most important, primary, main.",
    definitionEs: "De más importancia; primordial o principal.",
    translationEn: "main / principal / primary",
    translationEs: "principal",
    examples: [
      { sentence: "L'ingresso principale.", translationEn: "The main entrance.", translationEs: "La entrada principal." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "f",
    regularity: "reg",
    synonyms: ["primaria (primary)"],
    antonyms: ["secondaria (secondary)"]
  },
  "mentre": {
    baseForm: "mentre",
    partOfSpeechEn: "Conjunction",
    partOfSpeechEs: "Conjunción",
    grammaticalFormEn: "Subordinating Conjunction",
    grammaticalFormEs: "Conjunción temporal subordinada",
    definitionEn: "During the time that; while.",
    definitionEs: "Durante el período en el que ocurre otra acción; mientras.",
    translationEn: "while / whereas",
    translationEs: "mientras / entre tanto",
    examples: [
      { sentence: "Leggo mentre mangio.", translationEn: "I read while I eat.", translationEs: "Leo mientras como." }
    ],
    verbDetails: { isVerb: false }
  },
  "controllori": {
    baseForm: "controllore",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Officials who check tickets or verify safety parameters (conductors / monitors).",
    definitionEs: "Encargados en verificar billetes de pasajeros en transporte público; de servicio.",
    translationEn: "conductors / ticket-collectors / controllers",
    translationEs: "revisores / inspectores",
    examples: [
      { sentence: "I controllori salgono sul treno.", translationEn: "The conductors get on the train.", translationEs: "Los revisores suben al tren." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    synonyms: ["ispettori (inspectors)"]
  },
  "finivano": {
    baseForm: "finire",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Third-Person Plural Imperfect Indicative",
    grammaticalFormEs: "Tercera Persona Plural del Pretérito Imperfecto (Copretérito)",
    definitionEn: "Were finishing; bringing to an end.",
    definitionEs: "Terminaban o daban fin a una ocupación.",
    translationEn: "were finishing / ended",
    translationEs: "terminaban / finalizaban",
    examples: [
      { sentence: "Finivano sempre tardi.", translationEn: "They always finished late.", translationEs: "Terminaban siempre tarde." }
    ],
    verbDetails: { isVerb: true, partizipII: "finito", preterite: "finì", auxiliary: "avere/essere" },
    genderAndNumber: "pl.",
    regularity: "reg"
  },
  "verificare": {
    baseForm: "verificare",
    partOfSpeechEn: "Verb",
    partOfSpeechEs: "Verbo",
    grammaticalFormEn: "Infinitive",
    grammaticalFormEs: "Infinitivo",
    definitionEn: "To check, test the accuracy of, or inspect.",
    definitionEs: "Comprobar la veracidad o buen estado de algo; verificar.",
    translationEn: "to verify / to check / to inspect",
    translationEs: "verificar / comprobar",
    examples: [
      { sentence: "Devo verificare il saldo.", translationEn: "I must check the balance.", translationEs: "Tengo que comprobar el saldo." }
    ],
    verbDetails: { isVerb: true, partizipII: "verificato", preterite: "verificò", auxiliary: "avere" },
    regularity: "reg",
    synonyms: ["controllare (check)"]
  },
  "gli": {
    baseForm: "il",
    partOfSpeechEn: "Determiner / Definite Article",
    partOfSpeechEs: "Determinante / Artículo Definido",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Plural definite article used before masculine nouns starting with s+consonant, z, gn, x, ps or vowels.",
    definitionEs: "Artículo definido para nombres masculinos en plural que empiezan con s+consonante, z o vocal.",
    translationEn: "the",
    translationEs: "los",
    examples: [],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl."
  },
  "ultimi": {
    baseForm: "ultimo",
    partOfSpeechEn: "Adjective / Pronoun",
    partOfSpeechEs: "Adjetivo / Pronombre",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Coming after all others in time or space; last.",
    definitionEs: "Que viene al final de un grupo o serie; los últimos.",
    translationEn: "last / ultimate",
    translationEs: "últimos",
    examples: [
      { sentence: "Gli ultimi giorni dell'anno.", translationEn: "The last days of the year.", translationEs: "Los últimos días del año." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    antonyms: ["primi (first)"]
  },
  "biglietti": {
    baseForm: "biglietto",
    partOfSpeechEn: "Noun",
    partOfSpeechEs: "Sustantivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Passes or slips of paper printing right to travel, see a show (tickets).",
    definitionEs: "Pase impreso que faculta al viajero para montar a bordo; billetes.",
    translationEn: "tickets",
    translationEs: "billetes / boletos / entradas",
    examples: [
      { sentence: "Compriamo i biglietti per lo spettacolo.", translationEn: "We buy tickets for the show.", translationEs: "Compramos los boletos para el espectáculo." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg"
  },
  "elettronici": {
    baseForm: "elettronico",
    partOfSpeechEn: "Adjective",
    partOfSpeechEs: "Adjetivo",
    grammaticalFormEn: "Masculine Plural",
    grammaticalFormEs: "Masculino Plural",
    definitionEn: "Operating via computer chips or digital networks (electronic).",
    definitionEs: "Que funciona mediante microprocesadores o red de software; electrónicos.",
    translationEn: "electronic / digital",
    translationEs: "electrónicos / digitales",
    examples: [
      { sentence: "Dispositivi elettronici.", translationEn: "Electronic devices.", translationEs: "Dispositivos electrónicos." }
    ],
    verbDetails: { isVerb: false },
    genderAndNumber: "pl.",
    regularity: "reg",
    antonyms: ["analogici (analogical)"]
  }
};
