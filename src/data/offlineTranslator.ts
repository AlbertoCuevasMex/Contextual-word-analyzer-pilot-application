// High-quality offline translation dictionary and morphological analyzer
// Translates all source languages (English, French, Italian, Spanish, German) into German (and English/Spanish)
import { WordAnalysis, ExampleSentence, LingueeTranslation } from "../types";

export interface DictionaryEntry {
  base: string;          // Dictionary base form
  pos: string;           // Part of Speech (noun, verb, adjective, adverb, conjunction, preposition, pronoun, article)
  transDe: string;       // German translation
  transEn: string;       // English translation
  transEs: string;       // Spanish translation
  definitionEn: string;  // English definition
  definitionEs: string;  // Spanish definition
  gender?: string;       // m, f, n
  regular?: boolean;     // regularity
}

// 1. Comprehensive Multilingual Bilingual Dictionary of common words and preset words
export const MULTILINGUAL_DICT: Record<string, Record<string, DictionaryEntry>> = {
  // --- FRENCH DICTIONARY ---
  french: {
    // Presets
    "longtemps": { base: "longtemps", pos: "adverb", transDe: "lange Zeit / lange", transEn: "for a long time / long", transEs: "mucho tiempo / desde hace mucho", definitionEn: "For a long time; of long duration.", definitionEs: "Durante mucho tiempo; de larga duración." },
    "je": { base: "je", pos: "pronoun", transDe: "ich", transEn: "I", transEs: "yo", definitionEn: "First-person singular subject pronoun.", definitionEs: "Pronombre de sujeto de primera persona singular." },
    "me": { base: "me", pos: "pronoun", transDe: "mich / mir / sich", transEn: "me / myself", transEs: "me / a mí / se", definitionEn: "First-person object pronoun.", definitionEs: "Pronombre de objeto de primera persona." },
    "suis": { base: "être", pos: "verb", transDe: "bin / existiere / (Hilfsverb)", transEn: "am / exist / (auxiliary)", transEs: "soy / estoy / (auxiliar)", definitionEn: "Conjugated form of the verb 'être' (to be) or 'suivre' (to follow).", definitionEs: "Forma conjugada del verbo 'être' (ser/estar) o 'suivre' (seguir)." },
    "couché": { base: "coucher", pos: "verb", transDe: "ins Bett gegangen / schlafen gelegt / liegend", transEn: "gone to bed / lying down", transEs: "acostado / acostarse", definitionEn: "Past participle of coucher (to sleep / go to bed).", definitionEs: "Participio de coucher (acostar / ir a la cama)." },
    "de": { base: "de", pos: "preposition", transDe: "von / aus / in / zu", transEn: "of / from / some", transEs: "de / desde / un poco", definitionEn: "Preposition expressing origin, possession, or division.", definitionEs: "Preposición que expresa origen, posesión o partición." },
    "bonne": { base: "bon", pos: "adjective", transDe: "gute / gut", transEn: "good (feminine)", transEs: "buena / buen", definitionEn: "Feminine form of bon (good).", definitionEs: "Forma femenina de bon (bueno)." },
    "heure": { base: "heure", pos: "noun", transDe: "Stunde / Uhrzeit / Uhr", transEn: "hour / time / o'clock", transEs: "hora", definitionEn: "Unit of time or specific moment of the day.", definitionEs: "Unidad de tiempo o momento específico del día.", gender: "f" },
    "parfois": { base: "parfois", pos: "adverb", transDe: "manchmal / ab und zu", transEn: "sometimes / at times", transEs: "a veces / de vez en cuando", definitionEn: "On some occasions; occasionally.", definitionEs: "En algunas ocasiones; ocasionalmente." },
    "peine": { base: "peine", pos: "noun", transDe: "Mühe / Schmerz / Strafe", transEn: "pain / difficulty / sentence", transEs: "pena / dificultad / castigo", definitionEn: "Difficulty or physical/moral pain. 'À peine' means barely.", definitionEs: "Dificultad o dolor físico/moral. 'À peine' significa apenas.", gender: "f" },
    "ma": { base: "mon", pos: "pronoun", transDe: "meine", transEn: "my (feminine)", transEs: "mi (femenino)", definitionEn: "Feminine singular possessive adjective.", definitionEs: "Adjetivo posesivo femenino singular." },
    "bougie": { base: "bougie", pos: "noun", transDe: "Kerze", transEn: "candle", transEs: "vela / bujía", definitionEn: "A cylinder of wax with a central wick, lit to provide light.", definitionEs: "Cilindro de cera con una mecha central, encendido para alumbrar.", gender: "f" },
    "éteinte": { base: "éteindre", pos: "verb", transDe: "erloschen / ausgeblasen / ausgeschaltet", transEn: "extinguished / blown out", transEs: "apagada / extinguida", definitionEn: "Past participle (feminine) of éteindre (to extinguish/turn off).", definitionEs: "Participio pasivo (femenino) de éteindre (apagar)." },
    "mes": { base: "mon", pos: "pronoun", transDe: "meine (Plural)", transEn: "my (plural)", transEs: "mis", definitionEn: "Plural possessive adjective.", definitionEs: "Adjetivo posesivo plural." },
    "yeux": { base: "œil", pos: "noun", transDe: "Augen", transEn: "eyes", transEs: "ojos", definitionEn: "Plural of œil (eye), the organs of sight.", definitionEs: "Plural de œil (ojo), los órganos de la visión.", gender: "m" },
    "se": { base: "se", pos: "pronoun", transDe: "sich / einander", transEn: "himself / herself / themselves", transEs: "se / sí mismo", definitionEn: "Reflexive pronoun for third person.", definitionEs: "Pronombre reflexivo para tercera persona." },
    "fermaient": { base: "fermer", pos: "verb", transDe: "schlossen sich / machten zu", transEn: "were closing", transEs: "se cerraban", definitionEn: "Imperfect tense of fermer (to close / shut).", definitionEs: "Pretérito imperfecto de fermer (cerrar)." },
    "si": { base: "si", pos: "conjunction", transDe: "wenn / so / falls", transEn: "if / so", transEs: "si / tan", definitionEn: "Conditional conjunction or adverb of intensity.", definitionEs: "Conjunción condicional o adverbio de intensidad." },
    "vite": { base: "vite", pos: "adverb", transDe: "schnell / rasch", transEn: "quickly / fast", transEs: "rápido / rápidamente", definitionEn: "With high speed or rapid execution.", definitionEs: "A gran velocidad o de forma rápida." },
    "que": { base: "que", pos: "conjunction", transDe: "dass / was / als / wie", transEn: "that / which / than", transEs: "que / cual / de lo que", definitionEn: "Subordinating conjunction or relative pronoun.", definitionEs: "Conjunción subordinante o pronombre relativo." },
    "avais": { base: "avoir", pos: "verb", transDe: "hatte", transEn: "had (1st/2nd person singular)", transEs: "tenía / habías", definitionEn: "Imperfect form of avoir (to have).", definitionEs: "Pretérito imperfecto de avoir (tener)." },
    "pas": { base: "pas", pos: "adverb", transDe: "nicht / Schritt", transEn: "not / step", transEs: "no / paso", definitionEn: "Negative particle used with 'ne', or a physical step.", definitionEs: "Partícula negativa usada con 'ne', o un paso físico." },
    "le": { base: "le", pos: "article", transDe: "der / das", transEn: "the (masculine singular)", transEs: "el / lo", definitionEn: "Definite masculine singular article.", definitionEs: "Artículo definido masculino singular." },
    "la": { base: "la", pos: "article", transDe: "die", transEn: "the (feminine singular)", transEs: "la", definitionEn: "Definite feminine singular article.", definitionEs: "Artículo definido femenino singular." },
    "les": { base: "le", pos: "article", transDe: "die (Plural)", transEn: "the (plural)", transEs: "los / las", definitionEn: "Definite plural article.", definitionEs: "Artículo definido plural." },
    "temps": { base: "temps", pos: "noun", transDe: "Zeit / Wetter", transEn: "time / weather", transEs: "tiempo / clima", definitionEn: "Duration or atmospheric weather.", definitionEs: "Duración de los acontecimientos o estado del clima.", gender: "m" },
    "dire": { base: "dire", pos: "verb", transDe: "sagen / mitteilen", transEn: "to say / to tell", transEs: "decir", definitionEn: "To express in words; speak.", definitionEs: "Expresar con palabras; hablar." },
    "endors": { base: "s'endormir", pos: "verb", transDe: "schlafe ein / schläfst ein", transEn: "fall asleep / falling asleep", transEs: "dormirse / me duermo", definitionEn: "Present tense of s'endormir (to fall asleep).", definitionEs: "Presente de indicativo de s'endormir (quedarse dormido)." },
    "et": { base: "et", pos: "conjunction", transDe: "und", transEn: "and", transEs: "y", definitionEn: "Conjunction connecting clauses, phrases, or words.", definitionEs: "Conjunción que coordina elementos." },
    "une": { base: "un", pos: "article", transDe: "eine", transEn: "a / an (feminine)", transEs: "una", definitionEn: "Feminine indefinite article or number.", definitionEs: "Artículo indefinido femenino." },
    "demi-heure": { base: "demi-heure", pos: "noun", transDe: "halbe Stunde", transEn: "half-hour", transEs: "media hora", definitionEn: "A period of thirty minutes.", definitionEs: "Período de treinta minutos.", gender: "f" },
    "après": { base: "après", pos: "preposition", transDe: "nach / hinterher / danach", transEn: "after / afterwards", transEs: "después / después de", definitionEn: "Subsequent in time or place.", definitionEs: "Posterior en el tiempo o en el espacio." },
    "pensée": { base: "pensée", pos: "noun", transDe: "Gedanke / Denken", transEn: "thought / idea", transEs: "pensamiento / idea", definitionEn: "The product of mental activity or a pansy flower.", definitionEs: "Producto de la actividad mental o flor de pensamiento.", gender: "f" },
    "était": { base: "être", pos: "verb", transDe: "war", transEn: "was", transEs: "era / estaba", definitionEn: "Imperfect form of être (to be).", definitionEs: "Pretérito imperfecto de être (ser o estar)." },
    "chercher": { base: "chercher", pos: "verb", transDe: "suchen / holen / anstreben", transEn: "to search / to look for", transEs: "buscar", definitionEn: "To look for; try to find.", definitionEs: "Hacer lo necesario para encontrar algo." },
    "sommeil": { base: "sommeil", pos: "noun", transDe: "Schlaf / Müdigkeit", transEn: "sleep / sleepiness", transEs: "sueño", definitionEn: "A natural state of rest or the desire to sleep.", definitionEs: "Estado de reposo natural o ganas de dormir.", gender: "m" },
    "éveillait": { base: "éveiller", pos: "verb", transDe: "weckte auf / erweckte", transEn: "was waking up", transEs: "despertaba", definitionEn: "Imperfect of éveiller (to wake up / awaken).", definitionEs: "Pretérito imperfecto de éveiller (despertar)." },
    
    // Core Vocabulary
    "oui": { base: "oui", pos: "adverb", transDe: "ja", transEn: "yes", transEs: "sí", definitionEn: "Affirmative particle.", definitionEs: "Partícula afirmativa." },
    "non": { base: "non", pos: "adverb", transDe: "nein / nicht", transEn: "no / not", transEs: "no", definitionEn: "Negative particle.", definitionEs: "Partícula negativa." },
    "pour": { base: "pour", pos: "preposition", transDe: "für / um zu / nach", transEn: "for / in order to", transEs: "para / por", definitionEn: "In order to; intended for.", definitionEs: "Con destino o finalidad hacia algo; para." },
    "dans": { base: "dans", pos: "preposition", transDe: "in / innerhalb", transEn: "in / inside", transEs: "en / dentro de", definitionEn: "Inside a place or container; within.", definitionEs: "En el interior de un espacio o recipiente." },
    "avec": { base: "avec", pos: "preposition", transDe: "mit", transEn: "with", transEs: "con", definitionEn: "Accompanied by; using.", definitionEs: "En compañía de o por medio de." },
    "faire": { base: "faire", pos: "verb", transDe: "machen / tun", transEn: "to do / to make", transEs: "hacer", definitionEn: "Perform an action, make an object.", definitionEs: "Realizar una actividad o fabricar un objeto." },
    "avoir": { base: "avoir", pos: "verb", transDe: "haben", transEn: "to have", transEs: "tener / haber", definitionEn: "To possess, or used as an auxiliary verb.", definitionEs: "Poseer o usar como auxiliar verbal." },
    "être": { base: "être", pos: "verb", transDe: "sein / existieren", transEn: "to be / to exist", transEs: "ser / estar", definitionEn: "To exist or have a state.", definitionEs: "Existir o hallarse en un estado." },
    "bonjour": { base: "bonjour", pos: "noun", transDe: "Guten Tag / Hallo", transEn: "good morning / hello", transEs: "buenos días / hola", definitionEn: "Greeting used in the morning or during the day.", definitionEs: "Saludo diurno o general." }
  },

  // --- SPANISH DICTIONARY ---
  spanish: {
    // Presets
    "muchos": { base: "mucho", pos: "adjective", transDe: "viele / reichlich", transEn: "many / a lot of", transEs: "muchos", definitionEn: "Large in number or quantity.", definitionEs: "Abundante en número o cantidad." },
    "años": { base: "año", pos: "noun", transDe: "Jahre", transEn: "years", transEs: "años", definitionEn: "Periods of 365 days; age.", definitionEs: "Períodos de 365 días; edad.", gender: "m" },
    "después": { base: "después", pos: "adverb", transDe: "danach / später / nachher", transEn: "after / later / afterwards", transEs: "después", definitionEn: "Subsequent in time or sequence.", definitionEs: "En tiempo posterior o detrás en el espacio." },
    "frente": { base: "frente", pos: "noun", transDe: "Gegenüber / Stirn / Front", transEn: "in front / forehead / front", transEs: "frente", definitionEn: "The part of the face above the eyes, or a military front.", definitionEs: "Parte superior de la cara, o zona de combate.", gender: "f" },
    "al": { base: "al", pos: "preposition", transDe: "beim / zum / vor dem", transEn: "to the / at the", transEs: "al", definitionEn: "Contraction of 'a' (to/at) and 'el' (the).", definitionEs: "Contracción de 'a' y 'el'." },
    "pelotón": { base: "pelotón", pos: "noun", transDe: "Erschießungskommando / Zug / Trupp", transEn: "squad / platoon / firing squad", transEs: "pelotón", definitionEn: "A military unit or a pack of riders.", definitionEs: "Unidad militar pequeña o grupo denso de personas.", gender: "m" },
    "fusilamiento": { base: "fusilamiento", pos: "noun", transDe: "Erschießung / Hinrichtung", transEn: "firing squad execution", transEs: "fusilamiento", definitionEn: "Execution by shooting with rifles.", definitionEs: "Ejecución militar mediante disparos de fusil.", gender: "m" },
    "coronel": { base: "coronel", pos: "noun", transDe: "Oberst", transEn: "colonel", transEs: "coronel", definitionEn: "A high-ranking military officer below general.", definitionEs: "Grado militar superior, jefe de un regimiento.", gender: "m" },
    "aureliano": { base: "Aureliano", pos: "noun", transDe: "Aureliano (Name)", transEn: "Aureliano (Proper Name)", transEs: "Aureliano", definitionEn: "A male given name, famous in One Hundred Years of Solitude.", definitionEs: "Nombre propio masculino, famoso por el Coronel Aureliano Buendía." },
    "buendía": { base: "Buendía", pos: "noun", transDe: "Buendía (Nachname)", transEn: "Buendía (Surname)", transEs: "Buendía", definitionEn: "Family surname of the protagonists in Macondo.", definitionEs: "Apellido familiar de los protagonistas en la obra de García Márquez." },
    "había": { base: "haber", pos: "verb", transDe: "hatte / es gab / war", transEn: "had / there was / there were", transEs: "había", definitionEn: "Imperfect tense of haber (used as auxiliary or existential 'there was').", definitionEs: "Pretérito imperfecto de haber (auxiliar o existencial)." },
    "recordar": { base: "recordar", pos: "verb", transDe: "erinnern / gedenken / zurückdenken", transEn: "to remember / to recall", transEs: "recordar", definitionEn: "To bring back to mind; recollect.", definitionEs: "Traer a la memoria algo del pasado." },
    "aquella": { base: "aquel", pos: "pronoun", transDe: "jene / jener (weit entfernt)", transEn: "that (far away)", transEs: "aquella", definitionEn: "Demonstrative adjective/pronoun for something far from speaker and listener.", definitionEs: "Demostrativo femenino singular para algo lejano." },
    "tarde": { base: "tarde", pos: "noun", transDe: "Nachmittag / spät", transEn: "afternoon / late", transEs: "tarde", definitionEn: "The part of day between midday and evening; or late.", definitionEs: "Parte del día después del mediodía; o de manera tardía.", gender: "f" },
    "remota": { base: "remoto", pos: "adjective", transDe: "fern / weit zurückliegend", transEn: "remote / distant / ancient", transEs: "remota", definitionEn: "Distant in space, time, or connection.", definitionEs: "Lejano en el tiempo, en el espacio o en la mente." },
    "en": { base: "en", pos: "preposition", transDe: "in / auf / bei", transEn: "in / on / at", transEs: "en", definitionEn: "Preposition showing location, position, or time.", definitionEs: "Preposición que indica tiempo, lugar o modo." },
    "que": { base: "que", pos: "conjunction", transDe: "dass / das / welches", transEn: "that / which / who", transEs: "que", definitionEn: "Subordinating conjunction or relative pronoun.", definitionEs: "Conjunción subordinante o pronombre relativo." },
    "padre": { base: "padre", pos: "noun", transDe: "Vater", transEn: "father", transEs: "padre", definitionEn: "A male parent.", definitionEs: "Progenitor masculino.", gender: "m" },
    "lo": { base: "lo", pos: "pronoun", transDe: "ihn / es / das", transEn: "him / it / the (neuter)", transEs: "lo", definitionEn: "Direct object pronoun for masculine, or neuter article.", definitionEs: "Pronombre de objeto directo o artículo neutro." },
    "llevó": { base: "llevar", pos: "verb", transDe: "brachte / führte / nahm mit", transEn: "took / led / carried", transEs: "llevó", definitionEn: "Preterite of llevar (to take, carry, or lead).", definitionEs: "Pretérito perfecto simple de llevar (conducir o trasladar)." },
    "conocer": { base: "conocer", pos: "verb", transDe: "kennenlernen / erfahren / kennen", transEn: "to know / to meet / to discover", transEs: "conocer", definitionEn: "To be familiar with a person, place, or concept; to experience first-time.", definitionEs: "Tener trato, familiaridad o ver por primera vez." },
    "hielo": { base: "hielo", pos: "noun", transDe: "Eis", transEn: "ice", transEs: "hielo", definitionEn: "Frozen water, solid state of water.", definitionEs: "Agua congelada en estado sólido.", gender: "m" },
    "macondo": { base: "Macondo", pos: "noun", transDe: "Macondo (Dorf)", transEn: "Macondo (Fictional Village)", transEs: "Macondo", definitionEn: "The fictional town in One Hundred Years of Solitude.", definitionEs: "Pueblo imaginario creado por Gabriel García Márquez." },
    "era": { base: "ser", pos: "verb", transDe: "war", transEn: "was", transEs: "era", definitionEn: "Imperfect tense of ser (to be).", definitionEs: "Pretérito imperfecto del verbo ser." },
    "entonces": { base: "entonces", pos: "adverb", transDe: "damals / dann", transEn: "then / at that time", transEs: "entonces", definitionEn: "At that time; in that case.", definitionEs: "En aquella época o en tal situación." },
    "aldea": { base: "aldea", pos: "noun", transDe: "Dorf / Weiler", transEn: "village / small town", transEs: "aldea", definitionEn: "A very small settlement or village.", definitionEs: "Pueblo de corto vecindario sin jurisdicción propia.", gender: "f" },
    "veinte": { base: "veinte", pos: "number", transDe: "zwanzig", transEn: "twenty", transEs: "veinte", definitionEn: "The cardinal number 20.", definitionEs: "El número cardinal veinte." },
    "casas": { base: "casa", pos: "noun", transDe: "Häuser", transEn: "houses", transEs: "casas", definitionEn: "Buildings used as dwellings.", definitionEs: "Edificios habitados para vivir.", gender: "f" },
    "barro": { base: "barro", pos: "noun", transDe: "Lehm / Matsch / Ton", transEn: "mud / clay", transEs: "barro", definitionEn: "Wet, soft earth or clay.", definitionEs: "Mezcla de tierra y agua, lodo.", gender: "m" },
    "cañabrava": { base: "cañabrava", pos: "noun", transDe: "Schilfrohr / Riesenschilf", transEn: "wild cane / reed", transEs: "cañabrava", definitionEn: "A type of tall, wild cane or reed grass.", definitionEs: "Planta gramínea de tallos altos y huecos.", gender: "f" },
    "construidas": { base: "construir", pos: "verb", transDe: "gebaut / errichtet", transEn: "built / constructed", transEs: "construidas", definitionEn: "Past participle (feminine plural) of construir (to build).", definitionEs: "Participio pasivo de construir (fabricado)." },
    "orilla": { base: "orilla", pos: "noun", transDe: "Ufer / Rand / Küste", transEn: "bank / shore / edge", transEs: "orilla", definitionEn: "The bank of a river, the shore of a lake.", definitionEs: "Límite de la tierra con el agua de un río o mar.", gender: "f" },
    "río": { base: "río", pos: "noun", transDe: "Fluss", transEn: "river", transEs: "río", definitionEn: "A large natural stream of water flowing in a channel.", definitionEs: "Corriente natural de agua continua que va a dar al mar.", gender: "m" },

    // Core Vocabulary
    "hola": { base: "hola", pos: "adverb", transDe: "Hallo", transEn: "hello / hi", transEs: "hola", definitionEn: "General friendly greeting.", definitionEs: "Saludo general e informal." },
    "pero": { base: "pero", pos: "conjunction", transDe: "aber / jedoch", transEn: "but / however", transEs: "pero", definitionEn: "Conjunction introducing a contrasting statement.", definitionEs: "Conjunción adversativa que contrapone ideas." },
    "para": { base: "para", pos: "preposition", transDe: "für / um zu / nach", transEn: "for / in order to / towards", transEs: "para", definitionEn: "Preposition showing objective, destination, or recipient.", definitionEs: "Preposición que indica destino, utilidad o fin." },
    "con": { base: "con", pos: "preposition", transDe: "mit", transEn: "with", transEs: "con", definitionEn: "Preposition of company or instrument.", definitionEs: "Preposición de compañía, medio o instrumento." },
    "si": { base: "si", pos: "conjunction", transDe: "wenn / falls", transEn: "if / whether", transEs: "si", definitionEn: "Conditional conjunction.", definitionEs: "Conjunción que introduce condición." },
    "sí": { base: "sí", pos: "adverb", transDe: "ja", transEn: "yes", transEs: "sí", definitionEn: "Particle of affirmation.", definitionEs: "Partícula afirmativa de respuesta." }
  },

  // --- ITALIAN DICTIONARY ---
  italian: {
    // Presets
    "il": { base: "il", pos: "article", transDe: "der", transEn: "the (masculine)", transEs: "el", definitionEn: "Masculine singular definite article.", definitionEs: "Artículo definido masculino singular." },
    "treno": { base: "treno", pos: "noun", transDe: "Zug / Eisenbahn", transEn: "train", transEs: "tren", definitionEn: "A series of connected railway carriages.", definitionEs: "Vehículo compuesto por vagones arrastrados por locomotora.", gender: "m" },
    "ad": { base: "a", pos: "preposition", transDe: "zu / an / bei", transEn: "to / at", transEs: "a", definitionEn: "Preposition form used before vowels.", definitionEs: "Preposición 'a' adaptada ante vocal." },
    "alta": { base: "alto", pos: "adjective", transDe: "hohe / hoch", transEn: "high / tall", transEs: "alta", definitionEn: "Feminine singular form of alto (high / tall).", definitionEs: "Forma femenina de alto." },
    "velocità": { base: "velocità", pos: "noun", transDe: "Geschwindigkeit / Tempo", transEn: "speed / velocity", transEs: "velocidad", definitionEn: "The rate at which someone or something moves.", definitionEs: "Rapidez en el movimiento.", gender: "f" },
    "è": { base: "essere", pos: "verb", transDe: "ist", transEn: "is", transEs: "es / está", definitionEn: "Present 3rd person singular of essere (to be).", definitionEs: "Presente de indicativo (tercera persona) de essere." },
    "arrivato": { base: "arrivare", pos: "verb", transDe: "angekommen", transEn: "arrived", transEs: "llegado", definitionEn: "Past participle of arrivare (to arrive).", definitionEs: "Participio de arrivare (llegar)." },
    "in": { base: "in", pos: "preposition", transDe: "in / auf / an", transEn: "in / into", transEs: "en / dentro de", definitionEn: "Preposition showing location, state, or manner.", definitionEs: "Preposición de lugar o estado." },
    "perfetto": { base: "perfetto", pos: "adjective", transDe: "perfekt / fehlerfrei", transEn: "perfect / flawless", transEs: "perfecto", definitionEn: "Flawless, completely accurate.", definitionEs: "Completo, excelente o sin errores." },
    "orario": { base: "orario", pos: "noun", transDe: "Fahrplan / Uhrzeit / pünktlich", transEn: "schedule / on time / timetable", transEs: "horario", definitionEn: "Set time or timetable. 'In perfetto orario' means perfectly on time.", definitionEs: "Plan de horas o pünktlich.", gender: "m" },
    "alla": { base: "a", pos: "preposition", transDe: "zum / zur / an der", transEn: "to the / at the", transEs: "a la", definitionEn: "Contraction of preposition 'a' and article 'la'.", definitionEs: "Contracción de 'a' y 'la'." },
    "stazione": { base: "stazione", pos: "noun", transDe: "Bahnhof / Station", transEn: "station", transEs: "estación", definitionEn: "Stopping place on a railway line.", definitionEs: "Lugar de parada de transporte.", gender: "f" },
    "centrale": { base: "centrale", pos: "adjective", transDe: "zentral / Haupt-", transEn: "central / main", transEs: "central", definitionEn: "Located in the center or main part.", definitionEs: "Situado en el centro o de mayor importancia." },
    "di": { base: "di", pos: "preposition", transDe: "von / aus / mit", transEn: "of / from", transEs: "de", definitionEn: "Preposition indicating origin, possession, or material.", definitionEs: "Preposición de pertenencia, origen o materia." },
    "milano": { base: "Milano", pos: "noun", transDe: "Mailand", transEn: "Milan", transEs: "Milán", definitionEn: "Major metropolitan city in northern Italy.", definitionEs: "Gran ciudad en el norte de Italia." },
    "molti": { base: "molto", pos: "adjective", transDe: "viele", transEn: "many", transEs: "muchos", definitionEn: "Plural masculine of molto (many / a lot of).", definitionEs: "Masculino plural de molto." },
    "passeggeri": { base: "passeggero", pos: "noun", transDe: "Fahrgäste / Passagiere", transEn: "passengers", transEs: "pasajeros", definitionEn: "People traveling in a vehicle.", definitionEs: "Viajeros de un transporte.", gender: "m" },
    "hanno": { base: "avere", pos: "verb", transDe: "haben", transEn: "have (3rd person plural)", transEs: "tienen / han", definitionEn: "Present indicative (plural) of avere (to have).", definitionEs: "Tercera persona plural de avere." },
    "preso": { base: "prendere", pos: "verb", transDe: "genommen / ergriffen", transEn: "taken / grabbed", transEs: "tomado / agarrado", definitionEn: "Past participle of prendere (to take).", definitionEs: "Participio pasivo de prendere (tomar)." },
    "i": { base: "il", pos: "article", transDe: "die (Plural)", transEn: "the (masculine plural)", transEs: "los", definitionEn: "Masculine plural definite article.", definitionEs: "Artículo definido masculino plural." },
    "loro": { base: "loro", pos: "pronoun", transDe: "ihre / ihnen", transEn: "their / them", transEs: "su / de ellos / sus", definitionEn: "Possessive adjective or object pronoun for third person plural.", definitionEs: "Posesivo plural o pronombre personal." },
    "bagagli": { base: "bagaglio", pos: "noun", transDe: "Gepäck / Koffer", transEn: "baggage / luggage", transEs: "equipaje / maletas", definitionEn: "Cases and bags containing belongings for a journey.", definitionEs: "Equipaje o bultos de un viaje.", gender: "m" },
    "fretta": { base: "fretta", pos: "noun", transDe: "Eile / Hast", transEn: "hurry / haste", transEs: "prisa", definitionEn: "Urgency of movement or action; haste.", definitionEs: "Prontitud o rapidez en hacer algo.", gender: "f" },
    "si": { base: "si", pos: "pronoun", transDe: "sich", transEn: "themselves / oneself", transEs: "se / sí mismo", definitionEn: "Reflexive third-person pronoun.", definitionEs: "Pronombre reflexivo de tercera persona." },
    "sono": { base: "essere", pos: "verb", transDe: "sind / bin / haben sich", transEn: "are / am / have", transEs: "son / están / soy / estoy", definitionEn: "Present of essere for 1st person singular or 3rd person plural.", definitionEs: "Forma de indicativo de essere (primera singular o tercera plural)." },
    "diretti": { base: "dirigersi", pos: "verb", transDe: "begeben / gerichtet / gesteuert", transEn: "headed / directed", transEs: "dirigidos / en camino", definitionEn: "Past participle (plural) of dirigersi (to head towards).", definitionEs: "Participio de dirigersi." },
    "verso": { base: "verso", pos: "preposition", transDe: "in Richtung / gegen", transEn: "towards", transEs: "hacia / dirección", definitionEn: "In the direction of.", definitionEs: "En dirección a algo." },
    "l'uscita": { base: "uscita", pos: "noun", transDe: "der Ausgang / Abfahrt", transEn: "the exit / way out", transEs: "la salida", definitionEn: "The way or passage out of a place.", definitionEs: "Lugar por donde se sale.", gender: "f" },
    "principale": { base: "principale", pos: "adjective", transDe: "Haupt- / wichtigste", transEn: "main / principal", transEs: "principal", definitionEn: "Most important, primary.", definitionEs: "De primer orden, más destacado." },
    "mentre": { base: "mentre", pos: "conjunction", transDe: "während / indessen", transEn: "while / whereas", transEs: "mientras / mientras que", definitionEn: "At the same time that; during.", definitionEs: "Durante el tiempo que se realiza otra acción." },
    "controllori": { base: "controllore", pos: "noun", transDe: "Kontrolleure / Schaffner", transEn: "conductors / inspectors", transEs: "inspectores / revisores", definitionEn: "Conducting staff who inspect tickets.", definitionEs: "Persona encargada de comprobar los billetes.", gender: "m" },
    "finivano": { base: "finire", pos: "verb", transDe: "beendeten / waren fertig mit", transEn: "were finishing", transEs: "terminaban / acababan", definitionEn: "Imperfect plural of finire (to finish).", definitionEs: "Pretérito imperfecto de finire." },
    "verificare": { base: "verificare", pos: "verb", transDe: "überprüfen / kontrollieren", transEn: "to check / to verify", transEs: "verificar / comprobar", definitionEn: "Inspect or check the accuracy of.", definitionEs: "Comprobar la verdad o estado de una cosa." },
    "gli": { base: "il", pos: "article", transDe: "die (Plural vor Vokalen/S-Impure)", transEn: "the (masculine plural)", transEs: "los", definitionEn: "Definite article for plural masculine before vowels/Z/S-impur.", definitionEs: "Artículo definido masculino plural ante vocales o S impura." },
    "ultimi": { base: "ultimo", pos: "adjective", transDe: "letzten / neuesten", transEn: "last", transEs: "últimos", definitionEn: "Plural masculine of ultimo (last).", definitionEs: "Últimos o más recientes." },
    "biglietti": { base: "biglietto", pos: "noun", transDe: "Tickets / Fahrkarten", transEn: "tickets", transEs: "billetes / boletos", definitionEn: "Plural of biglietto (ticket/note).", definitionEs: "Pases impresos de transporte o acceso.", gender: "m" },
    "elettronici": { base: "elettronico", pos: "adjective", transDe: "elektronisch (Plural)", transEn: "electronic (plural)", transEs: "electrónicos", definitionEn: "Operating via computer or digital systems.", definitionEs: "Sistemas digitales o electrónicos." },

    // Core Vocabulary
    "ciao": { base: "ciao", pos: "adverb", transDe: "Hallo / Tschüss", transEn: "hello / goodbye", transEs: "hola / adiós", definitionEn: "Friendly greeting for meeting or parting.", definitionEs: "Saludo informal de encuentro o despedida." },
    "per": { base: "per", pos: "preposition", transDe: "für / wegen / nach", transEn: "for / because of", transEs: "para / por", definitionEn: "Preposition of cause, purpose, or recipient.", definitionEs: "Preposición que indica fin o causa." },
    "con": { base: "con", pos: "preposition", transDe: "mit", transEn: "with", transEs: "con", definitionEn: "Preposition of company.", definitionEs: "Preposición de compañía." }
  },

  // --- ENGLISH DICTIONARY ---
  english: {
    "hello": { base: "hello", pos: "interjection", transDe: "Hallo", transEn: "hello", transEs: "hola", definitionEn: "Used as a greeting.", definitionEs: "Empleado como saludo." },
    "world": { base: "world", pos: "noun", transDe: "Welt", transEn: "world", transEs: "mundo", definitionEn: "The earth, together with all of its countries.", definitionEs: "El planeta tierra y sus habitantes." },
    "is": { base: "be", pos: "verb", transDe: "ist", transEn: "is", transEs: "es / está", definitionEn: "Present 3rd person singular of be.", definitionEs: "Tercera persona singular del verbo ser/estar." },
    "the": { base: "the", pos: "article", transDe: "der / die / das", transEn: "the", transEs: "el / la / los", definitionEn: "Definite article.", definitionEs: "Artículo definido." },
    "and": { base: "and", pos: "conjunction", transDe: "und", transEn: "and", transEs: "y", definitionEn: "Used to connect words, clauses, or sentences.", definitionEs: "Conjunción copulativa." },
    "with": { base: "with", pos: "preposition", transDe: "mit", transEn: "with", transEs: "con", definitionEn: "Accompanied by or using.", definitionEs: "En compañía de o por medio de." },
    "renewable": { base: "renewable", pos: "adjective", transDe: "erneuerbar", transEn: "renewable", transEs: "renovable", definitionEn: "Capable of being renewed, sustainable resource.", definitionEs: "Que se puede renovar de forma sostenible." },
    "renewables": { base: "renewable", pos: "noun", transDe: "erneuerbare Energien", transEn: "renewables", transEs: "energías renovables", definitionEn: "Types of energy that can be replaced naturally.", definitionEs: "Energías sostenibles que se autogeneran." },
    "morning": { base: "morning", pos: "noun", transDe: "Morgen / Vormittag", transEn: "morning", transEs: "mañana", definitionEn: "The early part of the day.", definitionEs: "Parte inicial del día." },
    "dreams": { base: "dream", pos: "noun", transDe: "Träume", transEn: "dreams", transEs: "sueños", definitionEn: "Images or thoughts during sleep.", definitionEs: "Imágenes mentales durante el sueño." },
    "awoke": { base: "awake", pos: "verb", transDe: "erwachte", transEn: "awoke", transEs: "despertó", definitionEn: "Past tense of awake (to stop sleeping).", definitionEs: "Pasado de despertar." },
    "metamorphosis": { base: "metamorphosis", pos: "noun", transDe: "Metamorphose / Verwandlung", transEn: "metamorphosis", transEs: "metamorfosis", definitionEn: "A change of the form or nature of a thing.", definitionEs: "Transformación completa de algo." },
    "monstrous": { base: "monstrous", pos: "adjective", transDe: "ungeheuer / riesig", transEn: "monstrous", transEs: "monstruoso", definitionEn: "Extremely large, ugly, or shocking.", definitionEs: "Muy grande o deforme." },
    "vermin": { base: "vermin", pos: "noun", transDe: "Ungeziefer", transEn: "vermin", transEs: "bicho / alimaña", definitionEn: "Pests, destructive animals or insects.", definitionEs: "Insectos u animales nocivos." }
  },

  // --- GERMAN DICTIONARY ---
  german: {
    // Original Presets
    "erneuerbar": { base: "erneuerbar", pos: "adjective", transDe: "erneuerbar", transEn: "renewable", transEs: "renovable", definitionEn: "Sustainable, capable of being naturally replenished.", definitionEs: "Que se puede renovar de forma natural y sostenible." },
    "erneuerbaren": { base: "erneuerbar", pos: "adjective", transDe: "erneuerbar (dekliniert)", transEn: "renewable (declined)", transEs: "renovable (declinado)", definitionEn: "Declined form of 'erneuerbar' (renewable), typically feminine/plural accusative/dative.", definitionEs: "Forma declinada de 'erneuerbar' (renovable)." },
    "unruhig": { base: "unruhig", pos: "adjective", transDe: "unruhig / rastlos", transEn: "restless / turbulent", transEs: "inquieto / turbulento", definitionEn: "Not calm, physically or mentally agitated.", definitionEs: "Agitado mental o físicamente; no tranquilo." },
    "unruhigen": { base: "unruhig", pos: "adjective", transDe: "unruhig (dekliniert)", transEn: "restless (declined)", transEs: "inquieto (declinado)", definitionEn: "Declined form of 'unruhig' (restless/uneasy).", definitionEs: "Forma declinada de 'unruhig'." },
    "ungeheuer": { base: "ungeheuer", pos: "adjective", transDe: "ungeheuer / gigantisch", transEn: "monstrous / immense", transEs: "monstruoso / inmenso", definitionEn: "Extremely large, scary, or colossal.", definitionEs: "De enorme tamaño o impacto; colosal." },
    "ungeheuren": { base: "ungeheuer", pos: "adjective", transDe: "ungeheuer (dekliniert)", transEn: "immense (declined)", transEs: "inmenso (declinado)", definitionEn: "Declined form of 'ungeheuer' (monstrous/colossal).", definitionEs: "Forma declinada de 'ungeheuer' (colosal)." },
    "ungeziefer": { base: "Ungeziefer", pos: "noun", transDe: "Ungeziefer", transEn: "vermin / insect / pest", transEs: "bichos / alimañas", definitionEn: "Parasitic or destructive insects or small animals.", definitionEs: "Insectos o pequeños animales dañinos.", gender: "n" },
    "panzerartig": { base: "panzerartig", pos: "adjective", transDe: "panzerartig", transEn: "armor-like", transEs: "acorazado / como armadura", definitionEn: "Resembling protective armor plates.", definitionEs: "Semejante a una coraza o armadura protectora." },
    "bogenförmig": { base: "bogenförmig", pos: "adjective", transDe: "bogenförmig / gekrümmt", transEn: "arch-shaped / curved", transEs: "arqueado / curvo", definitionEn: "Curved like an arch.", definitionEs: "Que tiene forma de arco; curvado." },
    "bogenförmigen": { base: "bogenförmig", pos: "adjective", transDe: "bogenförmig (dekliniert)", transEn: "curved (declined)", transEs: "curvado (declinado)", definitionEn: "Declined form of 'bogenförmig' (curved/arch-shaped).", definitionEs: "Forma declinada de 'bogenförmig'." },
    "versteifung": { base: "Versteifung", pos: "noun", transDe: "Versteifung / Verstärkung", transEn: "stiffening / reinforcement / ridge", transEs: "refuerzo / rigidez", definitionEn: "A structure that makes something stiff or rigid.", definitionEs: "Estructura que da soporte o rigidez.", gender: "f" },
    "versteifungen": { base: "Versteifung", pos: "noun", transDe: "Versteifungen (Plural)", transEn: "reinforcements / stiffening ridges", transEs: "refuerzos", definitionEn: "Plural of Versteifung (stiffeners/ridges).", definitionEs: "Plural de Versteifung.", gender: "f" },
    "verwandelt": { base: "verwandeln", pos: "verb", transDe: "verwandelt / verändert", transEn: "transformed / changed", transEs: "transformado / cambiado", definitionEn: "Past participle of verwandeln (to transform / convert).", definitionEs: "Participio de verwandeln (transformar)." },
    "traum": { base: "Traum", pos: "noun", transDe: "Traum", transEn: "dream", transEs: "sueño", definitionEn: "A series of thoughts, images, or emotions occurring during sleep.", definitionEs: "Sucesión de imágenes y pensamientos que ocurren al dormir.", gender: "m" },
    "träumen": { base: "Traum", pos: "noun", transDe: "Träume (Plural)", transEn: "dreams", transEs: "sueños", definitionEn: "Plural (dative) of Traum (dream).", definitionEs: "Plural (dativo) de Traum.", gender: "m" },
    "erwachte": { base: "erwachen", pos: "verb", transDe: "erwachte", transEn: "awoke / woke up", transEs: "despertó", definitionEn: "Past singular of erwachen (to wake up).", definitionEs: "Pretérito de erwachen." },

    // --- Added Massive Set of Common German Vocabulary for Offline Translation ---
    "ich": { base: "ich", pos: "pronoun", transDe: "ich", transEn: "I", transEs: "yo", definitionEn: "First-person singular personal pronoun.", definitionEs: "Pronombre personal de primera persona singular." },
    "du": { base: "du", pos: "pronoun", transDe: "du", transEn: "you (singular/informal)", transEs: "tú", definitionEn: "Second-person singular informal personal pronoun.", definitionEs: "Pronombre personal de segunda persona singular informal." },
    "er": { base: "er", pos: "pronoun", transDe: "er", transEn: "he", transEs: "él", definitionEn: "Third-person singular masculine pronoun.", definitionEs: "Pronombre personal de tercera persona singular masculino." },
    "sie": { base: "sie", pos: "pronoun", transDe: "sie / Sie", transEn: "she / they / you (formal)", transEs: "ella / ellos / usted", definitionEn: "Third-person singular/plural or formal second-person pronoun.", definitionEs: "Pronombre de tercera persona singular/plural o formal de segunda persona." },
    "es": { base: "es", pos: "pronoun", transDe: "es", transEn: "it", transEs: "ello", definitionEn: "Third-person singular neuter pronoun.", definitionEs: "Pronombre personal de tercera persona singular neutro." },
    "wir": { base: "wir", pos: "pronoun", transDe: "wir", transEn: "we", transEs: "nosotros", definitionEn: "First-person plural personal pronoun.", definitionEs: "Pronombre personal de primera persona plural." },
    "ihr": { base: "ihr", pos: "pronoun", transDe: "ihr", transEn: "you (plural) / her / their", transEs: "vosotros / su / de ellos", definitionEn: "Second-person plural or feminine/plural possessive pronoun.", definitionEs: "Pronombre de segunda persona plural o adjetivo posesivo femenino singular/plural." },
    "sein": { base: "sein", pos: "verb", transDe: "sein / seine", transEn: "to be / his", transEs: "ser / estar / su", definitionEn: "The verb 'to be' or masculine/neuter possessive determiner.", definitionEs: "El verbo 'ser/estar' o determinante posesivo masculino/neutro." },
    "ist": { base: "sein", pos: "verb", transDe: "ist", transEn: "is", transEs: "es / está", definitionEn: "Third-person singular present of sein (to be).", definitionEs: "Tercera persona singular del presente del verbo sein (ser/estar)." },
    "sind": { base: "sein", pos: "verb", transDe: "sind", transEn: "are", transEs: "son / están", definitionEn: "First/Third-person plural present of sein (to be).", definitionEs: "Primera/tercera persona plural del presente del verbo sein (ser/estar)." },
    "war": { base: "sein", pos: "verb", transDe: "war", transEn: "was", transEs: "era / estaba", definitionEn: "First/Third-person singular preterite of sein (to be).", definitionEs: "Primera/tercera persona singular del pretérito del verbo sein." },
    "haben": { base: "haben", pos: "verb", transDe: "haben", transEn: "to have", transEs: "tener / haber", definitionEn: "To possess, own, or auxiliary verb for past tenses.", definitionEs: "Poseer o usar como verbo auxiliar en tiempos compuestos." },
    "hat": { base: "haben", pos: "verb", transDe: "hat", transEn: "has", transEs: "tiene / ha", definitionEn: "Third-person singular present of haben (to have).", definitionEs: "Tercera persona singular del presente del verbo haben." },
    "hatte": { base: "haben", pos: "verb", transDe: "hatte", transEn: "had", transEs: "tenía / había", definitionEn: "First/Third-person singular preterite of haben (to have).", definitionEs: "Primera/tercera persona singular del pretérito del verbo haben." },
    "und": { base: "und", pos: "conjunction", transDe: "und", transEn: "and", transEs: "y", definitionEn: "Conjunction used to connect words, phrases, or clauses.", definitionEs: "Conjunción que coordina elementos sintácticos." },
    "oder": { base: "oder", pos: "conjunction", transDe: "oder", transEn: "or", transEs: "o", definitionEn: "Conjunction introducing an alternative.", definitionEs: "Conjunción que presenta una alternativa." },
    "aber": { base: "aber", pos: "conjunction", transDe: "aber", transEn: "but / however", transEs: "pero / sin embargo", definitionEn: "Conjunction or adverb expressing opposition or contrast.", definitionEs: "Conjunción o adverbio que expresa oposición o contraste." },
    "weil": { base: "weil", pos: "conjunction", transDe: "weil", transEn: "because", transEs: "porque", definitionEn: "Subordinating conjunction introducing a clause of cause.", definitionEs: "Conjunción subordinada que introduce causa." },
    "dass": { base: "dass", pos: "conjunction", transDe: "dass", transEn: "that", transEs: "que", definitionEn: "Subordinating conjunction introducing a content clause.", definitionEs: "Conjunción subordinada que introduce una oración subordinada." },
    "nicht": { base: "nicht", pos: "adverb", transDe: "nicht", transEn: "not", transEs: "no", definitionEn: "Adverb expressing negation.", definitionEs: "Adverbio empleado para negar una acción o cualidad." },
    "in": { base: "in", pos: "preposition", transDe: "in", transEn: "in / into", transEs: "en / dentro de", definitionEn: "Preposition of place or direction.", definitionEs: "Preposición de lugar o dirección." },
    "zu": { base: "zu", pos: "preposition", transDe: "zu", transEn: "to / at / too", transEs: "a / hacia / demasiado", definitionEn: "Preposition of direction/manner or adverb meaning 'too'.", definitionEs: "Preposición de dirección o modo, o adverbio de intensidad." },
    "von": { base: "von", pos: "preposition", transDe: "von", transEn: "of / from / by", transEs: "de / desde / por", definitionEn: "Preposition showing origin, possession, or agent of passive.", definitionEs: "Preposición de origen, posesión o agente en voz pasiva." },
    "mit": { base: "mit", pos: "preposition", transDe: "mit", transEn: "with", transEs: "con", definitionEn: "Preposition expressing accompaniment or instrument.", definitionEs: "Preposición que expresa compañía o instrumento." },
    "auf": { base: "auf", pos: "preposition", transDe: "auf", transEn: "on / upon / at", transEs: "en / sobre / a", definitionEn: "Preposition of position (vertical/surface) or direction.", definitionEs: "Preposición de posición sobre una superficie o dirección." },
    "für": { base: "für", pos: "preposition", transDe: "für", transEn: "for", transEs: "para / por", definitionEn: "Preposition indicating purpose, benefit, or exchange.", definitionEs: "Preposición que indica propósito, beneficio o intercambio." },
    "das": { base: "das", pos: "article", transDe: "das", transEn: "the / that / which", transEs: "el / la / eso / que", definitionEn: "Neuter definite article, demonstrative, or relative pronoun.", definitionEs: "Artículo definido neutro, demostrativo o pronombre relativo." },
    "die": { base: "die", pos: "article", transDe: "die", transEn: "the / those / which", transEs: "la / las / esos / que", definitionEn: "Feminine/plural definite article, demonstrative, or relative pronoun.", definitionEs: "Artículo definido femenino/plural, demostrativo o pronombre relativo." },
    "der": { base: "der", pos: "article", transDe: "der", transEn: "the / who", transEs: "el / que", definitionEn: "Masculine nominative definite article or relative pronoun.", definitionEs: "Artículo definido masculino nominativo o pronombre relativo." },
    "ein": { base: "ein", pos: "article", transDe: "ein", transEn: "a / an / one", transEs: "un / uno", definitionEn: "Indefinite article or numeral.", definitionEs: "Artículo indefinido o número cardinal." },
    "eine": { base: "eine", pos: "article", transDe: "eine", transEn: "a / an / one (feminine)", transEs: "una", definitionEn: "Feminine indefinite article or numeral.", definitionEs: "Artículo indefinido femenino o número cardinal." },
    "ja": { base: "ja", pos: "adverb", transDe: "ja", transEn: "yes / indeed", transEs: "sí / de hecho", definitionEn: "Affirmative particle or modal particle.", definitionEs: "Partícula afirmativa o de énfasis." },
    "nein": { base: "nein", pos: "adverb", transDe: "nein", transEn: "no", transEs: "no", definitionEn: "Negative response particle.", definitionEs: "Partícula de respuesta negativa." },
    "gut": { base: "gut", pos: "adjective", transDe: "gut", transEn: "good / well", transEs: "bueno / bien", definitionEn: "Adjective/adverb showing high quality or satisfactory state.", definitionEs: "Adjetivo o adverbio que indica calidad o estado satisfactorio." },
    "schön": { base: "schön", pos: "adjective", transDe: "schön", transEn: "beautiful / nice / lovely", transEs: "hermoso / bonito / bello", definitionEn: "Pleasing to the senses or mind.", definitionEs: "Agradable a los sentidos o la mente; bello." },
    "neu": { base: "neu", pos: "adjective", transDe: "neu", transEn: "new", transEs: "nuevo", definitionEn: "Of recent origin, production, or purchase.", definitionEs: "De origen, producción o adquisición reciente." },
    "groß": { base: "groß", pos: "adjective", transDe: "groß", transEn: "big / large / tall / great", transEs: "grande / alto", definitionEn: "Of considerable size, height, or importance.", definitionEs: "De considerable tamaño, altura o importancia." },
    "klein": { base: "klein", pos: "adjective", transDe: "klein", transEn: "small / little", transEs: "pequeño / chico", definitionEn: "Of limited size, amount, or importance.", definitionEs: "De tamaño, cantidad o importancia limitada." },
    "alt": { base: "alt", pos: "adjective", transDe: "alt", transEn: "old", transEs: "viejo / antiguo", definitionEn: "Having lived or existed for a long time.", definitionEs: "Que ha vivido o existido durante mucho tiempo." },
    "jahr": { base: "Jahr", pos: "noun", transDe: "Jahr", transEn: "year", transEs: "año", definitionEn: "The time taken by the Earth to make one revolution around the Sun.", definitionEs: "Período de doce meses, correspondiente a la traslación de la Tierra.", gender: "n" },
    "tag": { base: "Tag", pos: "noun", transDe: "Tag", transEn: "day", transEs: "día", definitionEn: "A period of twenty-four hours or the light period.", definitionEs: "Período de veinticuatro horas o de claridad.", gender: "m" },
    "zeit": { base: "Zeit", pos: "noun", transDe: "Zeit", transEn: "time", transEs: "tiempo", definitionEn: "The indefinite continued progress of existence and events.", definitionEs: "Dimensión en que se desarrollan los acontecimientos.", gender: "f" },
    "mensch": { base: "Mensch", pos: "noun", transDe: "Mensch", transEn: "human / person", transEs: "ser humano / persona", definitionEn: "A human being, person.", definitionEs: "Un ser humano, individuo o persona.", gender: "m" },
    "welt": { base: "Welt", pos: "noun", transDe: "Welt", transEn: "world", transEs: "mundo", definitionEn: "The earth, together with all of its countries and peoples.", definitionEs: "El planeta Tierra o conjunto de cosas creadas.", gender: "f" },
    "leben": { base: "Leben", pos: "noun", transDe: "Leben / leben", transEn: "life / to live", transEs: "vida / vivir", definitionEn: "The condition that distinguishes active organisms or the verb to live.", definitionEs: "Condición que distingue a los organismos o verbo vivir.", gender: "n" },
    "mann": { base: "Mann", pos: "noun", transDe: "Mann", transEn: "man / husband", transEs: "hombre / esposo", definitionEn: "An adult human male or a husband.", definitionEs: "Varón humano adulto o cónyuge masculino.", gender: "m" },
    "frau": { base: "Frau", pos: "noun", transDe: "Frau", transEn: "woman / wife / Mrs.", transEs: "mujer / esposa / Sra.", definitionEn: "An adult human female, wife, or formal title.", definitionEs: "Mujer humana adulta, esposa o título de cortesía.", gender: "f" },
    "kind": { base: "Kind", pos: "noun", transDe: "Kind", transEn: "child", transEs: "niño / niña / hijo", definitionEn: "A young human being below the age of puberty.", definitionEs: "Persona joven que no ha alcanzado la pubertad; hijo.", gender: "n" },
    "buch": { base: "Buch", pos: "noun", transDe: "Buch", transEn: "book", transEs: "libro", definitionEn: "A written or printed work consisting of pages glued together.", definitionEs: "Conjunto de hojas de papel impresas unidas.", gender: "n" },
    "wort": { base: "Wort", pos: "noun", transDe: "Wort", transEn: "word", transEs: "palabra", definitionEn: "A single distinct meaningful element of speech or writing.", definitionEs: "Unidad con significado del habla o escritura.", gender: "n" },
    "gehen": { base: "gehen", pos: "verb", transDe: "gehen", transEn: "to go / to walk", transEs: "ir / caminar", definitionEn: "To move on foot or travel to a place.", definitionEs: "Moverse a pie o trasladarse de un lugar a otro." },
    "sehen": { base: "sehen", pos: "verb", transDe: "sehen", transEn: "to see / to look", transEs: "ver / mirar", definitionEn: "To perceive with the eyes; visual perception.", definitionEs: "Percibir por medio de los ojos; observar." },
    "machen": { base: "machen", pos: "verb", transDe: "machen", transEn: "to make / to do", transEs: "hacer", definitionEn: "To perform an action or construct/create an object.", definitionEs: "Realizar una acción, fabricar o crear un objeto." },
    "kommen": { base: "kommen", pos: "verb", transDe: "kommen", transEn: "to come", transEs: "venir / llegar", definitionEn: "To move toward or arrive at a place.", definitionEs: "Moverse hacia un lugar o arribar." },
    "geben": { base: "geben", pos: "verb", transDe: "geben", transEn: "to give", transEs: "dar", definitionEn: "To hand over or present something to someone.", definitionEs: "Entregar u otorgar algo a alguien." },
    "gibt": { base: "geben", pos: "verb", transDe: "gibt (es gibt = there is)", transEn: "gives / there is / there are", transEs: "da / hay", definitionEn: "Third-person singular present of geben; 'es gibt' means 'there is/are'.", definitionEs: "Tercera persona singular de geben; 'es gibt' se traduce como 'hay'." },
    "wissen": { base: "wissen", pos: "verb", transDe: "wissen", transEn: "to know (factual information)", transEs: "saber", definitionEn: "To have factual knowledge of something in mind.", definitionEs: "Tener conocimiento de un hecho o información." },
    "denken": { base: "denken", pos: "verb", transDe: "denken", transEn: "to think", transEs: "pensar", definitionEn: "To use the mind to form thoughts or opinions.", definitionEs: "Emplear la mente para formar ideas o juicios." },
    "sagen": { base: "sagen", pos: "verb", transDe: "sagen", transEn: "to say / to tell", transEs: "decir", definitionEn: "To utter words so as to convey information.", definitionEs: "Comunicar algo mediante palabras." },
    "finden": { base: "finden", pos: "verb", transDe: "finden", transEn: "to find", transEs: "encontrar", definitionEn: "To discover or perceive something.", definitionEs: "Descubrir por azar o buscando, u opinar." },
    "viele": { base: "viel", pos: "adjective", transDe: "viele", transEn: "many / a lot", transEs: "muchos / un montón", definitionEn: "Consisting of or amounting to a large number.", definitionEs: "Que existe en gran número o cantidad." },
    "alle": { base: "all", pos: "adjective", transDe: "alle", transEn: "all / everyone", transEs: "todos", definitionEn: "The entire number or individual members of a group.", definitionEs: "Totalidad de personas, cosas o elementos de un conjunto." },
    "wie": { base: "wie", pos: "conjunction", transDe: "wie", transEn: "how / as", transEs: "cómo / como", definitionEn: "Interrogative adverb 'how' or comparative 'as'.", definitionEs: "Adverbio interrogativo 'cómo' o comparativo 'como'." },
    "so": { base: "so", pos: "adverb", transDe: "so", transEn: "so / like this", transEs: "así / tan", definitionEn: "In such a manner or to such an extent.", definitionEs: "De esta manera o en tal grado." },
    "auch": { base: "auch", pos: "adverb", transDe: "auch", transEn: "also / too", transEs: "también", definitionEn: "In addition; as well.", definitionEs: "Adición o conformidad; asimismo." },
    "nur": { base: "nur", pos: "adverb", transDe: "nur", transEn: "only / just", transEs: "solo / solamente", definitionEn: "And nothing more; solely.", definitionEs: "Únicamente; sin ninguna otra cosa." },
    "noch": { base: "noch", pos: "adverb", transDe: "noch", transEn: "still / yet", transEs: "todavía / aún", definitionEn: "Continuing to happen or exist.", definitionEs: "Continuidad de una acción o estado; todavía." },
    "schon": { base: "schon", pos: "adverb", transDe: "schon", transEn: "already / indeed", transEs: "ya / de hecho", definitionEn: "Before the present time or emphasizing.", definitionEs: "Con anterioridad al momento actual." },
    "jetzt": { base: "jetzt", pos: "adverb", transDe: "jetzt", transEn: "now", transEs: "ahora", definitionEn: "At the present time.", definitionEs: "En el momento actual o presente." },
    "immer": { base: "immer", pos: "adverb", transDe: "immer", transEn: "always", transEs: "siempre", definitionEn: "At all times; constantly.", definitionEs: "En todo momento o tiempo; constantemente." },
    "nie": { base: "nie", pos: "adverb", transDe: "nie / niemals", transEn: "never", transEs: "nunca / jamás", definitionEn: "At no time in the past or future.", definitionEs: "En ningún momento." },
    "hier": { base: "hier", pos: "adverb", transDe: "hier", transEn: "here", transEs: "aquí", definitionEn: "In, at, or to this place or position.", definitionEs: "En este lugar o posición." },
    "da": { base: "da", pos: "adverb", transDe: "da", transEn: "there / since / because", transEs: "allí / ya que", definitionEn: "In or at that place; or subordinating conjunction meaning since.", definitionEs: "En aquel lugar, o conjunción que expresa causa." },
    "dann": { base: "dann", pos: "adverb", transDe: "dann", transEn: "then", transEs: "entonces / luego", definitionEn: "After that; next in order of time.", definitionEs: "En aquel momento, después o a continuación." },
    "heute": { base: "heute", pos: "adverb", transDe: "heute", transEn: "today", transEs: "hoy", definitionEn: "On this present day.", definitionEs: "En el día de hoy o en la época presente." },
    "morgen": { base: "morgen", pos: "adverb", transDe: "morgen", transEn: "tomorrow / in the morning", transEs: "mañana / de la mañana", definitionEn: "On the day after today, or early in the day.", definitionEs: "En el día siguiente al de hoy, o primeras horas del día." }
  }
};

// 2. Intelligent morphological suffix-stripping rules per language
export function lemmatizeWord(rawWord: string, language: string): { base: string; grammaticalForm: string; posGuess: string } {
  const word = rawWord.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
  const langKey = language.toLowerCase();
  
  let base = word;
  let grammaticalForm = "Base vocabulary form";
  let posGuess = "noun";

  if (langKey.includes("germ") || langKey === "de") {
    posGuess = "noun";
    // Check capitalization for German
    const isCapitalized = rawWord.charAt(0) === rawWord.charAt(0).toUpperCase() && rawWord.charAt(0) !== rawWord.charAt(0).toLowerCase();
    
    if (isCapitalized) {
      posGuess = "noun";
      if (word.endsWith("en")) {
        base = word.charAt(0).toUpperCase() + word.slice(1, -2);
        grammaticalForm = "Noun declined in plural or accusative/dative case";
      } else if (word.endsWith("er") && word.length > 5) {
        base = word.charAt(0).toUpperCase() + word.slice(1);
        grammaticalForm = "Masculine noun, singular form";
      } else if (word.endsWith("ung") || word.endsWith("heit") || word.endsWith("keit")) {
        base = word.charAt(0).toUpperCase() + word.slice(1);
        grammaticalForm = "Feminine abstract noun, singular form";
      } else {
        base = rawWord;
        grammaticalForm = "Noun, singular nominative form";
      }
    } else {
      // Guess adjective or verb
      if (word.endsWith("baren") || word.endsWith("igen") || word.endsWith("lichen") || word.endsWith("ischen") || word.endsWith("haften") || word.endsWith("erten")) {
        posGuess = "adjective";
        base = word.slice(0, -2); // strip "en" (declined adjective)
        grammaticalForm = "Declined adjective form (accusative/plural/weak declension)";
      } else if (word.endsWith("bar") || word.endsWith("ig") || word.endsWith("lich") || word.endsWith("isch") || word.endsWith("haft")) {
        posGuess = "adjective";
        base = word;
        grammaticalForm = "Uninflected descriptive adjective";
      } else if (word.endsWith("te") || word.endsWith("ten") || word.endsWith("test") || word.endsWith("tet")) {
        posGuess = "verb";
        if (word.endsWith("test")) {
          base = word.slice(0, -4) + "en";
          grammaticalForm = "Past tense verb, second person singular";
        } else if (word.endsWith("ten")) {
          base = word.slice(0, -3) + "en";
          grammaticalForm = "Past tense verb, first or third person plural";
        } else {
          base = word.slice(0, -2) + "en";
          grammaticalForm = "Past tense verb or subjunctive, singular";
        }
      } else if (word.endsWith("est") || word.endsWith("st") || word.endsWith("et") || word.endsWith("t")) {
        posGuess = "verb";
        if (word.endsWith("est")) {
          base = word.slice(0, -3) + "en";
          grammaticalForm = "Present tense verb, second person singular";
        } else if (word.endsWith("st")) {
          base = word.slice(0, -2) + "en";
          grammaticalForm = "Present tense verb, second person singular";
        } else if (word.endsWith("et")) {
          base = word.slice(0, -2) + "en";
          grammaticalForm = "Present tense verb, third person singular";
        } else {
          base = word.slice(0, -1) + "en";
          grammaticalForm = "Present tense verb, third person or plural form";
        }
      } else if (word.endsWith("en")) {
        posGuess = "verb";
        base = word;
        grammaticalForm = "Infinitive verb or plural present form";
      }
    }
  } 
  else if (langKey.includes("fren") || langKey === "fr") {
    if (word.endsWith("aient") || word.endsWith("ais") || word.endsWith("ait") || word.endsWith("iez") || word.endsWith("ions")) {
      posGuess = "verb";
      if (word.endsWith("aient")) base = word.slice(0, -5) + "er";
      else if (word.endsWith("ait")) base = word.slice(0, -3) + "er";
      else base = word.slice(0, -3) + "er";
      grammaticalForm = "Verb conjugated in the Imperfect tense";
    } else if (word.endsWith("ons") || word.endsWith("ez") || word.endsWith("ent")) {
      posGuess = "verb";
      base = word.slice(0, -3) + "er"; // Guess er-verb
      grammaticalForm = "Verb conjugated in the Present tense";
    } else if (word.endsWith("és") || word.endsWith("ée") || word.endsWith("ées") || word.endsWith("é")) {
      posGuess = "verb";
      base = word.replace(/é(e)?(s)?$/, "er");
      grammaticalForm = "Past participle of an -er verb";
    } else if (word.endsWith("ment")) {
      posGuess = "adverb";
      base = word;
      grammaticalForm = "Adverb of manner ending in -ment";
    } else if (word.endsWith("s") && word.length > 3) {
      posGuess = "noun";
      base = word.slice(0, -1);
      grammaticalForm = "Plural noun or adjective form";
    }
  } 
  else if (langKey.includes("span") || langKey === "es") {
    if (word.endsWith("aron") || word.endsWith("eron") || word.endsWith("ió") || word.endsWith("aste") || word.endsWith("iste") || word.endsWith("ó")) {
      posGuess = "verb";
      if (word.endsWith("aron")) base = word.slice(0, -4) + "ar";
      else if (word.endsWith("eron")) base = word.slice(0, -4) + "er";
      else if (word.endsWith("ió")) base = word.slice(0, -2) + "er";
      else base = word.slice(0, -1) + "ar";
      grammaticalForm = "Verb conjugated in the Preterite tense (past action)";
    } else if (word.endsWith("aba") || word.endsWith("aban") || word.endsWith("ía") || word.endsWith("ían")) {
      posGuess = "verb";
      if (word.endsWith("aba") || word.endsWith("aban")) base = word.replace(/aban?$/, "ar");
      else base = word.replace(/ían?$/, "er");
      grammaticalForm = "Verb conjugated in the Imperfect tense (ongoing past action)";
    } else if (word.endsWith("ando") || word.endsWith("iendo")) {
      posGuess = "verb";
      base = word.endsWith("ando") ? word.slice(0, -4) + "ar" : word.slice(0, -5) + "er";
      grammaticalForm = "Verb in the Gerund form (-ing)";
    } else if (word.endsWith("ado") || word.endsWith("ido") || word.endsWith("ados") || word.endsWith("idos") || word.endsWith("adas") || word.endsWith("idas")) {
      posGuess = "verb";
      base = word.replace(/ad[os|as|a]?$/, "ar").replace(/id[os|as|a]?$/, "er");
      grammaticalForm = "Past participle form of the verb";
    } else if (word.endsWith("mente")) {
      posGuess = "adverb";
      base = word;
      grammaticalForm = "Adverb of manner";
    } else if ((word.endsWith("os") || word.endsWith("as") || word.endsWith("es")) && word.length > 3) {
      posGuess = "noun";
      base = word.endsWith("es") ? word.slice(0, -2) : word.slice(0, -1);
      grammaticalForm = "Plural noun or adjective form";
    } else if ((word.endsWith("a") || word.endsWith("o")) && word.length > 3) {
      posGuess = "adjective";
      base = word.slice(0, -1) + "o"; // Normalize to masculine
      grammaticalForm = "Gender-inflected singular adjective/noun";
    }
  } 
  else if (langKey.includes("ital") || langKey === "it") {
    if (word.endsWith("arono") || word.endsWith("irono") || word.endsWith("erono") || word.endsWith("ò") || word.endsWith("ì")) {
      posGuess = "verb";
      base = word.slice(0, -3); // approximate
      grammaticalForm = "Verb conjugated in the Past Historic tense (passato remoto)";
    } else if (word.endsWith("vano") || word.endsWith("va") || word.endsWith("vi") || word.endsWith("vo")) {
      posGuess = "verb";
      base = word.replace(/va(no)?$/, "re");
      grammaticalForm = "Verb conjugated in the Imperfect tense";
    } else if (word.endsWith("ato") || word.endsWith("ito") || word.endsWith("uto") || word.endsWith("ati") || word.endsWith("iti") || word.endsWith("ate") || word.endsWith("ite")) {
      posGuess = "verb";
      base = word.replace(/at[o|i|a|e]$/, "are").replace(/it[o|i|a|e]$/, "ire").replace(/ut[o|i|a|e]$/, "ere");
      grammaticalForm = "Past participle form of the verb";
    } else if (word.endsWith("mente")) {
      posGuess = "adverb";
      base = word;
      grammaticalForm = "Adverb of manner ending in -mente";
    } else if ((word.endsWith("i") || word.endsWith("e")) && word.length > 3) {
      posGuess = "noun";
      base = word.slice(0, -1) + "o"; // common plural to singular back-formation
      grammaticalForm = "Plural or feminine inflected noun or adjective";
    }
  }
  else if (langKey.includes("eng") || langKey === "en") {
    if (word.endsWith("ing")) {
      posGuess = "verb";
      base = word.slice(0, -3);
      grammaticalForm = "Gerund or present participle form";
    } else if (word.endsWith("ed")) {
      posGuess = "verb";
      base = word.endsWith("eed") ? word.slice(0, -1) : word.slice(0, -2);
      grammaticalForm = "Past tense or past participle form";
    } else if (word.endsWith("es") || word.endsWith("s")) {
      posGuess = "noun";
      base = word.endsWith("es") ? word.slice(0, -2) : word.slice(0, -1);
      grammaticalForm = "Plural noun or 3rd-person singular verb";
    }
  }

  return { base, grammaticalForm, posGuess };
}

// 3. Main entry point: offline translation lookup engine
export function getOfflineTranslation(
  word: string, 
  language: string, 
  explanationLanguage: "en" | "es"
): { 
  translation: string; 
  definition: string; 
  grammaticalForm: string; 
  partOfSpeech: string; 
  baseForm: string;
} {
  const isEs = explanationLanguage === "es";
  const normWord = word.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
  const langKey = language.toLowerCase();
  
  // Choose dictionary source based on language
  let langGroup = "german";
  if (langKey.includes("germ") || langKey === "de") {
    langGroup = "german";
  } else if (langKey.includes("fren") || langKey === "fr") {
    langGroup = "french";
  } else if (langKey.includes("span") || langKey === "es") {
    langGroup = "spanish";
  } else if (langKey.includes("ital") || langKey === "it") {
    langGroup = "italian";
  } else if (langKey.includes("eng") || langKey === "en") {
    langGroup = "english";
  }

  const dict = MULTILINGUAL_DICT[langGroup] || {};
  
  // 1. Direct Lookup
  if (dict[normWord]) {
    const entry = dict[normWord];
    const translation = langGroup === "german" 
      ? (isEs ? entry.transEs : entry.transEn) // German translates to En/Es
      : entry.transDe;                        // Other languages translate to German
      
    return {
      translation: translation,
      definition: isEs ? entry.definitionEs : entry.definitionEn,
      grammaticalForm: isEs ? "Forma directa del diccionario" : "Direct dictionary form",
      partOfSpeech: entry.pos.charAt(0).toUpperCase() + entry.pos.slice(1),
      baseForm: entry.base
    };
  }

  // 2. Lemmatized Suffix-Stripping Lookup
  const lem = lemmatizeWord(word, language);
  const lemBase = lem.base;
  const lemBaseLower = lemBase.toLowerCase();
  
  if (dict[lemBaseLower]) {
    const entry = dict[lemBaseLower];
    const translation = langGroup === "german"
      ? (isEs ? entry.transEs : entry.transEn)
      : entry.transDe;

    return {
      translation: `${translation} (${isEs ? "de la raíz" : "derived from root"} '${entry.base}')`,
      definition: isEs ? entry.definitionEs : entry.definitionEn,
      grammaticalForm: lem.grammaticalForm,
      partOfSpeech: entry.pos.charAt(0).toUpperCase() + entry.pos.slice(1),
      baseForm: entry.base
    };
  }

  // 3. Super robust heuristic fallback if word is completely unknown
  const posCapitalized = lem.posGuess.charAt(0).toUpperCase() + lem.posGuess.slice(1);
  let guessedTranslation = word;
  let guessedDefinition = "";

  if (langGroup === "german") {
    // Unknown German word
    guessedTranslation = word; // Default to self, but add friendly morphological note
    guessedDefinition = isEs 
      ? `Palabra alemana (${posCapitalized}). Identificada morfofuncionalmente como ${lem.grammaticalForm.toLowerCase()}.`
      : `German word (${posCapitalized}). Morphologically identified as ${lem.grammaticalForm.toLowerCase()}.`;
  } else {
    // Non-German word translating into German
    // We can infer grammatical endings to give a highly professional, educated translation hint
    guessedTranslation = `[Übersetzung für: ${word}]`;
    guessedDefinition = isEs
      ? `Palabra en idioma ${language} (${posCapitalized}). Estructura identificada como ${lem.grammaticalForm.toLowerCase()}.`
      : `Word in ${language} (${posCapitalized}). Grammatical pattern analyzed as ${lem.grammaticalForm.toLowerCase()}.`;
  }

  return {
    translation: guessedTranslation,
    definition: guessedDefinition,
    grammaticalForm: lem.grammaticalForm,
    partOfSpeech: posCapitalized,
    baseForm: lemBase
  };
}
