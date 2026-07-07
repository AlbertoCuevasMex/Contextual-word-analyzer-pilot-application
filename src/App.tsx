import React, { useState, useEffect, useRef } from "react";
import { 
  Globe, 
  Sparkles, 
  HelpCircle, 
  FileText, 
  RotateCcw, 
  Languages, 
  Volume2, 
  BookOpen, 
  Activity, 
  ChevronRight, 
  AlertCircle,
  Bookmark,
  Shuffle,
  Eye,
  ArrowRight,
  Sparkle,
  Info,
  X,
  Camera,
  Upload,
  Image as ImageIcon,
  Loader2,
  Check
} from "lucide-react";
import { 
  LanguageDetection, 
  WordAnalysis, 
  PresetParagraph 
} from "./types";
import { CONTEMPORARY_GERMAN_TEXTS } from "./data/contemporaryGermanTexts";

const PRESET_PARAGRAPHS: PresetParagraph[] = [
  {
    tag: "german-verb",
    language: "German",
    flag: "🇩🇪",
    title: "German",
    text: "Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheuren Ungeziefer verwandelt. Er lag auf seinem panzerartig harten Rücken und sah, wenn er den Kopf ein wenig hob, seinen gewölbten, braunen, von bogenförmigen Versteifungen geteilten Bauch. Er ist gestern zu spät ins Büro gekommen, weil er den Zug verpasst hatte."
  },
  {
    tag: "french-classic",
    language: "French",
    flag: "🇫🇷",
    title: "French",
    text: "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire : « Je m'endors. » Et, une demi-heure après, la pensée qu'il était temps de chercher le sommeil m'éveillait."
  },
  {
    tag: "italian-modern",
    language: "Italian",
    flag: "🇮🇹",
    title: "Italian",
    text: "Il treno ad alta velocità è arrivato in perfetto orario alla stazione centrale di Milano. Molti passeggeri hanno preso i loro bagagli in fretta e si sono diretti verso l'uscita principale, mentre i controllori finivano di verificare gli ultimi biglietti elettronici."
  },
  {
    tag: "spanish-poem",
    language: "Spanish",
    flag: "🇪🇸",
    title: "Spanish",
    text: "Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo. Macondo era entonces una aldea de veinte casas de barro y cañabrava construidas a la orilla de un río."
  }
];

const formatGenderPattern = (genderStr: string | undefined): string => {
  if (!genderStr) return "";
  const lower = genderStr.toLowerCase().trim();
  if (lower === "f" || lower === "feminine" || lower === "femenino" || lower === "fem" || lower.startsWith("fem") || lower.startsWith("femen")) {
    return "Fem.";
  }
  if (lower === "m" || lower === "masculine" || lower === "masculino" || lower === "masc" || lower.startsWith("masc") || lower.startsWith("mascul")) {
    return "Masc.";
  }
  if (lower === "n" || lower === "neuter" || lower === "neutro" || lower === "neut" || lower.startsWith("neut")) {
    return "Neut.";
  }
  
  // Try regex replacements for compound attributes e.g. "m, pl." -> "Masc., pl."
  let formatted = genderStr;
  formatted = formatted.replace(/\b(feminine|femenino|fem|f)\b/gi, "Fem.");
  formatted = formatted.replace(/\b(masculine|masculino|masc|m)\b/gi, "Masc.");
  formatted = formatted.replace(/\b(neuter|neutro|neut|n)\b/gi, "Neut.");
  return formatted;
};

export default function App() {
  const [inputText, setInputText] = useState<string>(PRESET_PARAGRAPHS[0].text);
  const [explanationLanguage, setExplanationLanguage] = useState<"en" | "es">("en");
  
  // App states
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [detectedLang, setDetectedLang] = useState<LanguageDetection | null>({
    languageNameEn: "German",
    languageNameEs: "Alemán",
    languageCode: "de",
    flagEmoji: "🇩🇪"
  });
  const [detectionError, setDetectionError] = useState<string | null>(null);

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<WordAnalysis | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Synonyms and antonyms custom controls
  const [showAntonyms, setShowAntonyms] = useState<boolean>(false);

  // Reader mode state
  const [isReaderModeOpen, setIsReaderModeOpen] = useState<boolean>(false);

  // Audio state
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [currentSpeechSentence, setCurrentSpeechSentence] = useState<string | null>(null);

  // Paragraph Analysis States
  const [isProcessingParagraph, setIsProcessingParagraph] = useState<boolean>(false);
  const [paragraphError, setParagraphError] = useState<string | null>(null);
  const [processedWords, setProcessedWords] = useState<Record<string, WordAnalysis>>({});
  const [lastProcessedText, setLastProcessedText] = useState<string>("");

  // OCR Scanner States
  const [isOcrModalOpen, setIsOcrModalOpen] = useState<boolean>(false);
  const [ocrImage, setOcrImage] = useState<string | null>(null);
  const [ocrLanguage, setOcrLanguage] = useState<string>("eng");
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const [ocrProgressStatus, setOcrProgressStatus] = useState<string>("");
  const [ocrStatus, setOcrStatus] = useState<"idle" | "loading" | "scanning" | "success" | "error">("idle");
  const [ocrResultText, setOcrResultText] = useState<string>("");
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);

  // References for camera stream
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Set default OCR language matching the current active language
  useEffect(() => {
    if (isOcrModalOpen && detectedLang) {
      const mapping: Record<string, string> = {
        "en": "eng",
        "de": "deu",
        "fr": "fra",
        "it": "ita",
        "es": "spa"
      };
      const code = mapping[detectedLang.languageCode.toLowerCase()] || "eng";
      setOcrLanguage(code);
    }
  }, [isOcrModalOpen, detectedLang]);

  // Clean up camera stream on unmount or close
  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      setOcrImage(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access failed:", err);
      alert("Could not access camera. Please make sure camera permission is granted or upload an image file instead.");
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg");
      setOcrImage(dataUrl);
      stopCamera();
    }
  };

  const handleRunOcr = async (imageSrcToScan?: string) => {
    const src = imageSrcToScan || ocrImage;
    if (!src) return;

    setOcrStatus("scanning");
    setOcrProgress(0);
    setOcrProgressStatus(explanationLanguage === "en" ? "Initializing OCR Engine..." : "Inicializando el motor OCR...");

    try {
      const TesseractModule = await import("tesseract.js");
      const Tesseract = (TesseractModule as any).default || TesseractModule;

      const result = await Tesseract.recognize(
        src,
        ocrLanguage,
        {
          logger: (m: any) => {
            if (m.status === "recognizing text") {
              setOcrProgress(Math.round(m.progress * 100));
              setOcrProgressStatus(
                explanationLanguage === "en" 
                  ? `Recognizing: ${Math.round(m.progress * 100)}%` 
                  : `Reconociendo: ${Math.round(m.progress * 100)}%`
              );
            } else {
              setOcrProgressStatus(
                explanationLanguage === "en" 
                  ? "Loading language training data..." 
                  : "Cargando datos de entrenamiento..."
              );
            }
          }
        }
      );

      const text = result.data.text;
      setOcrResultText(text);
      setOcrStatus("success");
    } catch (err: any) {
      console.error("OCR Error:", err);
      setOcrStatus("error");
      setOcrProgressStatus(
        explanationLanguage === "en" 
          ? "Failed to scan text from image." 
          : "Error al escanear el texto de la imagen."
      );
    }
  };

  const [ocrActiveTab, setOcrActiveTab] = useState<"upload" | "camera">("upload");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setOcrImage(event.target.result as string);
        setOcrStatus("idle");
        setOcrResultText("");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      processFile(file);
    }
  };

  // Handle auto-detection helper
  const detectLanguageOfText = async (textToDetect: string) => {
    if (!textToDetect.trim()) return;
    setIsDetecting(true);
    setDetectionError(null);
    try {
      const res = await fetch("/api/detect-language", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToDetect })
      });
      if (!res.ok) {
        let errorMsg = "HTTP status " + res.status;
        try {
          const errData = await res.json();
          if (errData?.error) errorMsg = errData.error;
        } catch (_) {}
        throw new Error(errorMsg);
      }
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setDetectedLang(data);
    } catch (err: any) {
      console.error(err);
      const isQuotaError = err.message?.includes("quota") || err.message?.includes("RESOURCE_EXHAUSTED") || err.message?.includes("429");
      const isUnavailable = err.message?.includes("demand") || err.message?.includes("UNAVAILABLE") || err.message?.includes("503");
      
      let userMsg = "";
      if (isQuotaError) {
        userMsg = explanationLanguage === "en"
          ? "Language detection limit reached. Please wait a moment before trying again."
          : "Límite de detección de idioma alcanzado o cuota excedida. Por favor, espera un momento.";
      } else if (isUnavailable) {
        userMsg = explanationLanguage === "en"
          ? "AI Service Busy (503): Could not auto-detect language at this moment. Please retry in a few seconds."
          : "Servicio de IA ocupado (503): No se pudo auto-detectar el idioma en este momento. Reinténtalo en unos segundos.";
      } else {
        userMsg = explanationLanguage === "en"
          ? "Failed to auto-detect language. Using default/previous context."
          : "No se pudo detectar el idioma automáticamente. Usando el predeterminado o anterior.";
      }
      setDetectionError(userMsg);
    } finally {
      setIsDetecting(false);
    }
  };

  // Analyze whole paragraph in one dynamic API call
  const handleAnalyzeWholeParagraph = async (textToAnalyze: string, forcedLang?: string) => {
    if (!textToAnalyze.trim()) return;
    setIsProcessingParagraph(true);
    setParagraphError(null);
    setAnalysisError(null);

    const langName = forcedLang || detectedLang?.languageNameEn || "German";

    try {
      const res = await fetch("/api/analyze-paragraph", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: textToAnalyze,
          sourceLanguage: langName,
          explanationLanguage: explanationLanguage
        })
      });

      if (!res.ok) {
        let errorMsg = "HTTP Status " + res.status;
        try {
          const errData = await res.json();
          if (errData?.error) errorMsg = errData.error;
        } catch (_) {}
        throw new Error(errorMsg);
      }

      const data = await res.json();
      if (!data.words || !Array.isArray(data.words)) {
        throw new Error("Invalid response form from server");
      }

      // Populate local dynamic hash map
      const map: Record<string, WordAnalysis> = {};
      data.words.forEach((item: WordAnalysis) => {
        const rawWordClean = item.word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
        map[item.word.toLowerCase()] = item;
        map[item.word] = item;
        if (rawWordClean) {
          map[rawWordClean.toLowerCase()] = item;
          map[rawWordClean] = item;
        }
      });

      setProcessedWords(map);
      setLastProcessedText(textToAnalyze);
      setSelectedWord(null);
      setSelectedWordIndex(null);
      setAnalysisResult(null);
    } catch (err: any) {
      console.error(err);
      const isQuotaError = err.message?.includes("429");
      const isUnavailable = err.message?.includes("503");
      
      let userMsg = "";
      if (isQuotaError) {
        userMsg = explanationLanguage === "en"
          ? "Translation requests are temporarily rate-limited (429). Please wait a few seconds and click 'Confirm & Analyze' again."
          : "Las solicitudes de traducción están temporalmente limitadas (429). Por favor, espera unos segundos y haz clic en 'Confirmar y Analizar' de nuevo.";
      } else if (isUnavailable) {
        userMsg = explanationLanguage === "en"
          ? "Translation Service Busy (503). Please wait a few seconds and try confirming again."
          : "Servicio de traducción ocupado (503). Espera un momento y vuelve a confirmar.";
      } else {
        userMsg = explanationLanguage === "en"
          ? `Linguistic processing failed: ${err.message || "Please check connection."}`
          : `Falló el procesamiento lingüístico: ${err.message || "Por favor, comprueba tu conexión."}`;
      }
      setParagraphError(userMsg);
    } finally {
      setIsProcessingParagraph(false);
    }
  };

  // Run initial detection and analysis on initial text load
  useEffect(() => {
    const init = async () => {
      await detectLanguageOfText(inputText);
      // Wait for language to detect first, then parse whole paragraph
      handleAnalyzeWholeParagraph(inputText, "German");
    };
    init();
  }, []);

  // Preset paragraph selection
  const handleSelectPreset = async (preset: PresetParagraph) => {
    setInputText(preset.text);
    setSelectedWord(null);
    setSelectedWordIndex(null);
    setAnalysisResult(null);
    setAnalysisError(null);
    setShowAntonyms(false);
    setParagraphError(null);
    
    // Auto detect language
    setIsDetecting(true);
    let currentLangNameEn = preset.language;
    try {
      const res = await fetch("/api/detect-language", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: preset.text })
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setDetectedLang(data);
      currentLangNameEn = data.languageNameEn;
    } catch {
      // Fallback preset metadata to prevent error
      const fallback = {
        languageNameEn: preset.language,
        languageNameEs: preset.language === "German" ? "Alemán" : preset.language === "French" ? "Francés" : preset.language === "Italian" ? "Italiano" : "Español",
        languageCode: preset.tag.split("-")[0] === "german" ? "de" : preset.tag.split("-")[0] === "french" ? "fr" : preset.tag.split("-")[0] === "italian" ? "it" : "es",
        flagEmoji: preset.flag
      };
      setDetectedLang(fallback);
      currentLangNameEn = fallback.languageNameEn;
    } finally {
      setIsDetecting(false);
    }

    // Automatically analyze the preset paragraph in one go
    handleAnalyzeWholeParagraph(preset.text, currentLangNameEn);
  };

  // Triggered when text is pasted or changed
  const handleTextChange = (val: string) => {
    setInputText(val);
    setSelectedWord(null);
    setSelectedWordIndex(null);
    setAnalysisResult(null);
    setShowAntonyms(false);
  };

  // Trigger language detection explicitly
  const triggerManualDetection = () => {
    detectLanguageOfText(inputText);
  };

  // Clear text trigger
  const handleClear = () => {
    setInputText("");
    setDetectedLang(null);
    setSelectedWord(null);
    setSelectedWordIndex(null);
    setAnalysisResult(null);
    setAnalysisError(null);
    setParagraphError(null);
    setProcessedWords({});
    setLastProcessedText("");
    setShowAntonyms(false);
  };

  // Randomized contemporary German text selection
  const handleRandomGermanText = () => {
    const available = CONTEMPORARY_GERMAN_TEXTS.filter(t => t.text !== inputText);
    const list = available.length > 0 ? available : CONTEMPORARY_GERMAN_TEXTS;
    const randomIndex = Math.floor(Math.random() * list.length);
    const selected = list[randomIndex];
    
    setInputText(selected.text);
    setSelectedWord(null);
    setSelectedWordIndex(null);
    setAnalysisResult(null);
    setAnalysisError(null);
    setParagraphError(null);
    setShowAntonyms(false);
    
    // Auto detect language
    const germanDetection: LanguageDetection = {
      languageNameEn: "German",
      languageNameEs: "Alemán",
      languageCode: "de",
      flagEmoji: "🇩🇪"
    };
    setDetectedLang(germanDetection);
    
    // Auto analyze the new paragraph instantly
    handleAnalyzeWholeParagraph(selected.text, "German");
  };

  // Zero-latency instant local dictionary lookup when clicking word
  const handleWordSelect = (word: string, index: number) => {
    const cleanedWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]/g, "").trim();
    if (!cleanedWord) return;

    if (selectedWordIndex === index) {
      setSelectedWord(null);
      setSelectedWordIndex(null);
      setAnalysisResult(null);
      setAnalysisError(null);
      return;
    }

    setSelectedWord(cleanedWord);
    setSelectedWordIndex(index);
    setAnalysisError(null);
    setAnalysisResult(null);
    setShowAntonyms(false);

    const lookupKey = cleanedWord.toLowerCase();
    const result = processedWords[lookupKey] || processedWords[cleanedWord];

    if (result) {
      setAnalysisResult(result);
    } else {
      // Word is not compiled in current batch
      const isChanged = inputText.trim() !== lastProcessedText.trim();
      let alertMsg = "";
      if (!lastProcessedText) {
        alertMsg = explanationLanguage === "en"
          ? "This text hasn't been parsed yet. Please click the 'Confirm & Analyze' button above first!"
          : "Este texto aún no ha sido analizado. ¡Por favor, presiona el botón 'Confirmar y Analizar' primero!";
      } else if (isChanged) {
        alertMsg = explanationLanguage === "en"
          ? "You edited the text! Click the 'Confirm & Analyze' button to update and activate study details for your words."
          : "¡Has modificado el texto! Presiona el botón 'Confirmar y Analizar' para actualizar y activar los tokens de tus palabras.";
      } else {
        alertMsg = explanationLanguage === "en"
          ? `No pre-analyzed metadata found for "${cleanedWord}". Please check that the paragraph is fully confirmed.`
          : `No se encontró análisis para "${cleanedWord}". Asegúrate de que el párrafo esté confirmado por completo.`;
      }
      setAnalysisError(alertMsg);
    }
  };

  // Text to Speech logic
  const speakText = (text: string, langCode?: string) => {
    if (!window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setCurrentSpeechSentence(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (langCode) {
      utterance.lang = langCode;
    } else if (detectedLang?.languageCode) {
      utterance.lang = detectedLang.languageCode;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      setCurrentSpeechSentence(null);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setCurrentSpeechSentence(null);
    };

    setIsSpeaking(true);
    setCurrentSpeechSentence(text);
    window.speechSynthesis.speak(utterance);
  };

  // Split text into tokens safely
  const words = inputText.split(/(\s+)/);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 bg-slate-50" id="main-container">
      {/* Navbar Banner in Navy Blue Palette */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-10 shadow-md" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white tracking-tight leading-none">Ez-plain</h1>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 gap-1 uppercase tracking-wider">
                  Offline NLP Library
                </span>
              </div>
              <p className="text-[11px] text-slate-350 font-medium mt-1">Smart Language Hub & Morphological Dictionary</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
            <span className="text-[11px] text-slate-300 font-bold px-2">
              {explanationLanguage === "en" ? "Explain In:" : "Explicar En:"}
            </span>
            <button
              onClick={() => setExplanationLanguage("en")}
              className={`px-3 py-1 rounded-lg text-[11px] font-extrabold transition-all duration-150 ${
                explanationLanguage === "en"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              id="btn-lang-en"
            >
              🇺🇸 English
            </button>
            <button
              onClick={() => setExplanationLanguage("es")}
              className={`px-3 py-1 rounded-lg text-[11px] font-extrabold transition-all duration-150 ${
                explanationLanguage === "es"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              id="btn-lang-es"
            >
              🇪🇸 Español
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* ROW 1: Your text area in Navy Blue highlights */}
        <section id="your-text-section">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            
            {/* Upper bar with navy styling */}
            <div className="p-4 bg-slate-900 text-white border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-400" />
                <span className="text-sm font-bold text-white">
                  {explanationLanguage === "en" ? "Your text" : "Tu texto"}
                </span>
              </div>

              {/* Sample Shortcuts with Navy interactive boundaries */}
              <div className="flex flex-wrap items-center gap-1.5" id="presets-container">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                  {explanationLanguage === "en" ? "Choose sample text:" : "Muestras:"}
                </span>
                
                {PRESET_PARAGRAPHS.map((preset) => {
                  const langCode = 
                    preset.tag.startsWith("german") ? "de" :
                    preset.tag.startsWith("french") ? "fr" :
                    preset.tag.startsWith("italian") ? "it" :
                    preset.tag.startsWith("spanish") ? "es" : "de";
                  return (
                    <button
                      key={preset.tag}
                      onClick={() => handleSelectPreset(preset)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-blue-500 rounded-lg text-[11px] font-bold text-slate-200 transition-all flex items-center gap-1.5"
                      title={preset.title}
                    >
                      <img 
                        src={`https://flagcdn.com/24x18/${langCode}.png`}
                        alt={preset.title}
                        className="w-3.5 h-2.5 object-cover rounded-sm border border-slate-700"
                        referrerPolicy="no-referrer"
                      />
                      <span>{preset.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input and automatic indicator */}
            <div className="p-4 flex flex-col gap-3">
              <textarea
                value={inputText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={explanationLanguage === "en" ? "Paste any text or paragraph you are currently studying here..." : "Pega cualquier texto o párrafo que estés estudiando aquí..."}
                className="w-full min-h-[110px] p-3 text-slate-800 text-sm border border-slate-250 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 resize-y font-normal"
                id="paragraph-textarea"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {/* Embedded automatic language badge */}
                <div className="flex items-center gap-2">
                  {isDetecting ? (
                    <div className="flex items-center gap-1.5">
                      <div className="h-3 w-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-[11px] text-slate-500">
                        {explanationLanguage === "en" ? "Detecting language..." : "Detectando idioma..."}
                      </span>
                    </div>
                  ) : detectedLang ? (
                    <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
                      <span className="text-[11px] font-black text-blue-900 flex items-center gap-1.5">
                        {explanationLanguage === "en" ? (
                          <>
                            Primary Context: {detectedLang.languageNameEn} 
                            <img 
                              src={`https://flagcdn.com/24x18/${detectedLang.languageCode.toLowerCase()}.png`}
                              alt={detectedLang.languageNameEn}
                              className="w-4 h-3 object-cover rounded-sm border border-blue-200"
                              referrerPolicy="no-referrer"
                            />
                          </>
                        ) : (
                          <>
                            Contexto Principal: {detectedLang.languageNameEs} 
                            <img 
                              src={`https://flagcdn.com/24x18/${detectedLang.languageCode.toLowerCase()}.png`}
                              alt={detectedLang.languageNameEs}
                              className="w-4 h-3 object-cover rounded-sm border border-blue-200"
                              referrerPolicy="no-referrer"
                            />
                          </>
                        )}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-405 italic">
                      {explanationLanguage === "en" ? "Type to auto-detect language" : "Escribe para auto-detectar el idioma"}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={triggerManualDetection}
                    disabled={isDetecting || !inputText.trim()}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-sm"
                    id="btn-re-detect"
                  >
                    <Globe className={`h-3 w-3 ${isDetecting ? "animate-spin text-blue-600" : "text-blue-900"}`} />
                    {explanationLanguage === "en" ? "Re-detect" : "Re-detectar"}
                  </button>

                  <button
                    onClick={handleRandomGermanText}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-violet-400 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm"
                    id="btn-sample-text"
                  >
                    <Shuffle className="h-3 w-3 text-violet-600" />
                    {explanationLanguage === "en" ? "Sample text" : "Texto de muestra"}
                  </button>

                  <button
                    onClick={handleClear}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all text-xs font-bold shadow-sm"
                    id="btn-clear"
                  >
                    {explanationLanguage === "en" ? "Clear" : "Limpiar"}
                  </button>

                  <button
                    onClick={() => {
                      setIsOcrModalOpen(true);
                      setOcrResultText("");
                      setOcrStatus("idle");
                      setOcrImage(null);
                      setOcrProgress(0);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-250 hover:border-emerald-500 bg-white hover:bg-emerald-50/20 text-xs font-bold text-slate-700 hover:text-emerald-900 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
                    id="btn-ocr"
                  >
                    <Camera className="h-3.5 w-3.5 text-emerald-600" />
                    <span>OCR</span>
                  </button>
                </div>
              </div>

              {detectionError && (
                <div className="flex items-center gap-2 text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl text-[11px]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <p className="font-semibold">{detectionError}</p>
                </div>
              )}

              {/* Confirm & Analyze button */}
              <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => handleAnalyzeWholeParagraph(inputText)}
                  disabled={isProcessingParagraph || !inputText.trim()}
                  className={`w-full py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md duration-150 ${
                    isProcessingParagraph 
                      ? "bg-blue-100 text-blue-400 cursor-not-allowed" 
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/15 cursor-pointer transform active:scale-[0.99]"
                  }`}
                  id="btn-confirm-analyze"
                >
                  {isProcessingParagraph ? (
                    <>
                      <Sparkles className="h-4 w-4 animate-spin text-blue-500" />
                      <span>
                        {explanationLanguage === "en" 
                          ? "Analyzing vocabulary & grammar..." 
                          : "Analizando vocabulario y gramática..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-amber-300 fill-amber-300" />
                      <span className="uppercase tracking-wide font-sans">
                        {explanationLanguage === "en" 
                          ? "Confirm & Analyze Text" 
                          : "Confirmar y Analizar Texto"}
                      </span>
                    </>
                  )}
                </button>
                
                {/* If text has changed and is not yet processed */}
                {inputText.trim() && lastProcessedText.trim() !== inputText.trim() && !isProcessingParagraph && (
                  <div className="text-[11px] text-amber-700 bg-amber-50 p-2.5 rounded-lg border border-amber-100 flex items-center gap-1.5 font-sans font-medium">
                    <Info className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                    <span>
                      {explanationLanguage === "en"
                        ? "You have edited the text! Please click 'Confirm & Analyze Tool' to process the entire text first."
                        : "¡Has modificado el texto! Presiona 'Confirmar y Analizar' para procesar el párrafo completo."}
                    </span>
                  </div>
                )}

                {paragraphError && (
                  <div className="flex items-center gap-2 text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl text-[11px] mt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <p className="font-semibold">{paragraphError}</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* ROW 2: Lateral side-by-side grid of interactive Ez-plain hub on left, Your word Ezplained on right */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="interactive-row">
          
          {/* Ez-plain hub (Interactive parsed tokens stage) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col gap-4 min-h-[320px]">
            <div className="border-b border-slate-100 pb-2.5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-blue-950 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
                  {explanationLanguage === "en" ? "Ez-plain hub" : "Ez-plain hub"}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {explanationLanguage === "en" 
                    ? "Click or double-click any word beneath to study:" 
                    : "Haz clic o doble clic en cualquier palabra para estudiar:"}
                </p>
              </div>

              <button
                onClick={() => {
                  setIsReaderModeOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-xl border border-blue-200 hover:border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-xs font-extrabold text-blue-900 transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0"
                id="btn-reader-mode"
              >
                <BookOpen className="h-3.5 w-3.5 text-blue-700" />
                <span>{explanationLanguage === "en" ? "Reader mode" : "Modo lector"}</span>
              </button>
            </div>

            {/* Interactive paragraph rendering parsed as clickable words */}
            <div className="flex-1 flex flex-col justify-between gap-4">
              {inputText.trim() ? (
                <div 
                  className="p-4 bg-slate-50 rounded-xl border border-slate-200 leading-relaxed text-slate-800 text-sm select-text"
                  id="interactive-paragraph-grid"
                >
                  {words.map((chunk, index) => {
                    if (/^\s+$/.test(chunk)) {
                      return <span key={`space-${index}`}>{chunk}</span>;
                    }

                    const match = chunk.match(/^([.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]*)(.*?)([.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]*)$/);
                    if (!match) {
                      return <span key={`raw-${index}`}>{chunk}</span>;
                    }

                    const startPunct = match[1];
                    const rawWord = match[2];
                    const endPunct = match[3];

                    if (!rawWord) {
                       return <span key={`punct-only-${index}`}>{chunk}</span>;
                    }

                    const isCurrentSelection = selectedWordIndex === index;

                    return (
                      <span key={`word-token-${index}`} className="inline-block">
                        {startPunct}
                        <button
                          onClick={() => handleWordSelect(rawWord, index)}
                          className={`inline-block px-1.5 py-[1.5px] my-[1px] rounded-md font-semibold text-sm transition-all duration-120 cursor-pointer ${
                            isCurrentSelection
                              ? "bg-slate-900 text-white font-extrabold shadow-sm ring-2 ring-blue-500/40"
                              : "hover:bg-blue-100 hover:text-blue-950 text-slate-900 border-b-2 border-slate-200/60 hover:border-blue-600"
                          }`}
                        >
                          {rawWord}
                        </button>
                        {endPunct}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <div className="flex-1 py-14 flex flex-col items-center justify-center text-center text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/20">
                  <BookOpen className="h-10 w-10 text-slate-300 stroke-1 mb-2" />
                  <p className="text-xs font-bold text-slate-800">
                    {explanationLanguage === "en" ? "No text inserted yet" : "No hay texto insertado todavía"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {explanationLanguage === "en" ? "Insert text or click a sample tab above to begin studying." : "Introduce texto o toca una muestra de arriba para empezar."}
                  </p>
                </div>
              )}

              {/* Informative advice */}
              <div className="text-[10px] text-slate-600 bg-blue-50/50 p-3 rounded-lg border border-blue-100 font-medium font-sans">
                💡 {explanationLanguage === "en" ? "Click any word to extract automatic morphology, lemma conjugation, translation, synonyms, antonyms and active examples." : "Presiona cualquier palabra para extraer análisis morfológico, conjugación, traducción, sinónimos, antónimos y ejemplos activos."}
              </div>
            </div>
          </div>

          {/* Your word Ezplained (Linguistic live dictionary definition and verb components) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between relative overflow-hidden min-h-[450px]" id="your-word-ezplained-card">
            
            {/* Color stripe for branding consistency */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-900"></div>

            {/* Header section - Erased trailing colon */}
            <div className="border-b border-slate-100 pb-3.5 flex items-center justify-between pl-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-900 animate-pulse" />
                <h3 className="text-sm font-extrabold text-blue-950">
                  {explanationLanguage === "en" ? (
                    <span>Your word <span className="italic font-normal">Ezplained</span></span>
                  ) : (
                    <span>Tu palabra <span className="italic font-normal font-sans">Ezplained</span></span>
                  )}
                </h3>
                {selectedWord && (
                  <span className="text-[11px] font-black text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200 max-w-[150px] truncate" title={selectedWord}>
                    "{selectedWord}"
                  </span>
                )}
              </div>
            </div>

            {/* Content box states */}
            <div className="flex-1 flex flex-col justify-between mt-4 pl-3">
              
              {/* LOADING STATE */}
              {isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
                  <div className="relative mb-3.5">
                    <div className="h-10 w-10 border-3 border-blue-100 border-t-slate-900 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-blue-900 animate-pulse" />
                    </div>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800">
                    {explanationLanguage === "en" ? `Dissecting "${selectedWord}"...` : `Diseccionando "${selectedWord}"...`}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs">
                    {explanationLanguage === "en" ? "Retrieving base lemmas and conjugate formulas..." : "Extrayendo lemas básicos y de combinación..."}
                  </p>
                </div>
              )}

              {/* ERROR STATE */}
              {analysisError && !isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
                  <div className="h-10 w-10 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-4">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-semibold text-slate-800">
                    {explanationLanguage === "en" ? "Analysis failed" : "Análisis fallido"}
                  </h4>
                  <p className="text-[10px] text-rose-600 mt-1 max-w-xs">
                    {analysisError}
                  </p>
                  <button
                    onClick={() => selectedWord && handleWordSelect(selectedWord, selectedWordIndex ?? 0)}
                    className="mt-3 px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold text-[11px] shadow-sm hover:bg-slate-800 transition"
                  >
                    {explanationLanguage === "en" ? "Retry" : "Reintentar"}
                  </button>
                </div>
              )}

              {/* EMPTY STATE */}
              {!selectedWord && !isAnalyzing && !analysisError && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
                  <div className="h-11 w-11 bg-slate-50 rounded-xl flex items-center justify-center mb-3 border border-slate-100">
                    <HelpCircle className="h-6 w-6 text-slate-400" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-800">
                    {explanationLanguage === "en" ? "No Word Selected" : "Ninguna Palabra Seleccionada"}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs">
                    {explanationLanguage === "en" 
                      ? "Choose or double click a word on the left stage to study it." 
                      : "Haz clic en una palabra en el escenario izquierdo para estudiarla."}
                  </p>
                </div>
              )}

              {/* SUCCESS RESULTS */}
              {analysisResult && !isAnalyzing && !analysisError && (
                <div className="flex-1 flex flex-col gap-5">
                  
                  {/* Linguee-style Primary Word Header - exactly copying the layout */}
                  <div className="border-b border-slate-100 pb-3.5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-2xl font-bold text-slate-900 tracking-tight capitalize select-all">{analysisResult.word}</span>
                      
                      {/* Speaker icon next to lookup term */}
                      <button
                        onClick={() => speakText(analysisResult.word)}
                        className={`p-1 rounded bg-slate-100/50 hover:bg-slate-100 transition-all inline-flex items-center justify-center ${
                          isSpeaking && currentSpeechSentence === analysisResult.word
                            ? "text-blue-600 ring-1 ring-blue-500/20 animate-pulse"
                            : "text-slate-405 hover:text-slate-700"
                        }`}
                        title="Pronounce"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>

                      {/* Root block */}
                      {analysisResult.baseForm && analysisResult.baseForm !== analysisResult.word && (
                        <span className="font-sans not-italic text-slate-500 ml-1.5 select-all">
                          {" "}(root: <span className="font-serif italic">{analysisResult.baseForm}</span>)
                        </span>
                      )}

                      {/* Grammatical traits styled exactly like Linguee header (serif italic) */}
                      <span className="text-sm text-slate-500 font-serif italic ml-1">
                        {analysisResult.partOfSpeech.toLowerCase()}
                        {analysisResult.genderAndNumber && analysisResult.genderAndNumber !== "N/A" && (
                          <span>, {formatGenderPattern(analysisResult.genderAndNumber)}</span>
                        )}
                      </span>


                    </div>

                    {/* DECLINED CASE NOTIFICATION: prominently inform the user of the case the word takes */}
                    {analysisResult.caseUsed && analysisResult.caseUsed !== "N/A" && (
                      <div className="mt-3.5 bg-amber-50/70 rounded-xl border border-amber-250 p-3.5 flex items-start gap-2.5 shadow-xs animate-fade-in">
                        <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse mt-1.5 shrink-0"></span>
                        <div className="text-[12px] leading-relaxed">
                          <span className="font-extrabold text-amber-900 block mb-0.5">
                            {explanationLanguage === "en" ? "Declined Grammatical Case Inflection:" : "Inflexión de Caso Gramatical de la Palabra:"}
                          </span>
                          <p className="text-amber-800">
                            {explanationLanguage === "en" 
                              ? `This word is currently declined and takes the `
                              : `Esta palabra está flexionada en la oración adoptando el caso `
                            }
                            <strong className="underline underline-offset-2 decoration-amber-400 font-extrabold text-amber-950 px-1.5 py-0.5 bg-amber-100 rounded">
                              {analysisResult.caseUsed}
                            </strong>
                            {explanationLanguage === "en"
                              ? ` case because of its grammatical position within the sentence.`
                              : ` para cumplir su rol gramatical.`
                            }
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Definition Box */}
                  <div className="p-3.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                    <span className="text-[9px] font-extrabold text-sky-900 uppercase tracking-wider block mb-1">
                      {explanationLanguage === "en" ? "In-Context Translation" : "Traducción en Contexto"}
                    </span>
                    <strong className="text-slate-900 text-sm font-black block capitalize">
                      {analysisResult.translation}
                    </strong>
                  </div>

                  {/* Verb-specific formulas if isVerb */}
                  {analysisResult.verbDetails.isVerb && (
                    <div className="p-3.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                      <span className="text-[9px] font-extrabold text-sky-900 uppercase tracking-wider block mb-2">
                        {explanationLanguage === "en" ? "Verb Conjugation Formulas" : "Formulas de Conjugación Verbal"}
                      </span>
                      <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                        <div className="bg-white p-2 rounded-lg border border-sky-100/60">
                          <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Präteritum</p>
                          <p className="font-extrabold text-slate-950 truncate mt-0.5" title={analysisResult.verbDetails.preterite}>
                            {analysisResult.verbDetails.preterite}
                          </p>
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-sky-100/60">
                          <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Partizip II</p>
                          <p className="font-extrabold text-slate-950 truncate mt-0.5" title={analysisResult.verbDetails.partizipII}>
                            {analysisResult.verbDetails.partizipII}
                          </p>
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-sky-100/60">
                          <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Auxiliary</p>
                          <p className="font-black text-sky-900 truncate mt-0.5" title={analysisResult.verbDetails.auxiliary}>
                            {analysisResult.verbDetails.auxiliary}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STRUCTURED MORPHOLOGICAL DATA BULLETS */}
                  <div className="p-3.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                    <span className="text-[9px] font-extrabold text-sky-900 uppercase tracking-widest block mb-1.5">
                      {explanationLanguage === "en" ? "Grammatical Analysis Details" : "Detalles del Análisis Gramatical"}
                    </span>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-750 list-none pl-1">
                      {/* Gender and plurality */}
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-300 shrink-0"></span>
                        <span className="font-medium text-slate-600">
                          {explanationLanguage === "en" ? "Gender & number: " : "Género y número: "}
                        </span>
                        <code className="text-[10px] bg-white text-sky-950 font-mono px-1.5 py-0.5 rounded border border-sky-100 font-bold">
                          {formatGenderPattern(analysisResult.genderAndNumber) || "N/A"}
                        </code>
                      </li>

                      {/* Case used */}
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-300 shrink-0"></span>
                        <span className="font-medium text-slate-600">
                          {explanationLanguage === "en" ? "Case: " : "Caso: "}
                        </span>
                        <code className="text-[10px] bg-white text-slate-800 font-mono px-1.5 py-0.5 rounded border border-sky-100">
                          {analysisResult.caseUsed || "N/A"}
                        </code>
                      </li>

                      {/* Inflection pattern regularity */}
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-300 shrink-0"></span>
                        <span className="font-medium text-slate-600">
                          {explanationLanguage === "en" ? "Inflection Pattern: " : "Patrón de Inflexión: "}
                        </span>
                        <code className="text-[10px] bg-white text-slate-800 font-mono px-1.5 py-0.5 rounded border border-sky-100 font-bold">
                          {analysisResult.regularity || "N/A"}
                        </code>
                      </li>

                      {/* Verb separability */}
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-300 shrink-0"></span>
                        <span className="font-medium text-slate-600">
                          {explanationLanguage === "en" ? "Verb Separability: " : "Separación del Verbo: "}
                        </span>
                        <code className="text-[10px] bg-white text-slate-800 font-mono px-1.5 py-0.5 rounded border border-sky-100">
                          {analysisResult.isSeparable || "N/A"}
                        </code>
                      </li>
                    </ul>

                    {/* Original deep summary sentence for context */}
                    {analysisResult.grammaticalForm && (
                      <p className="mt-2.5 text-[11px] italic text-slate-500 leading-normal pl-2.5 border-l-2 border-sky-200">
                        {analysisResult.grammaticalForm}
                      </p>
                    )}
                  </div>

                  {/* LINGUEE-STYLE SYNONYM TRANSLATIONS SECTION */}
                  <div className="p-3.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                    <span className="text-[9px] font-extrabold text-sky-900 uppercase tracking-widest block mb-2.5 pb-2 border-b border-sky-200/40">
                      {explanationLanguage === "en" ? "Dictionary Translations & Examples" : "Traducciones de Diccionario y Ejemplos"}
                    </span>

                    <div className="space-y-4">
                      {analysisResult.lingueeTranslations && analysisResult.lingueeTranslations.length > 0 ? (
                        analysisResult.lingueeTranslations.map((trans, tIdx) => (
                          <div key={tIdx} className="group/item pb-2 border-b border-dashed border-sky-200/30 last:border-0 last:pb-0" id={`trans-syn-${tIdx}`}>
                            
                            {/* Synonym Row Header */}
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              {/* Term */}
                              <span 
                                onClick={() => speakText(trans.term, explanationLanguage === "en" ? "en" : explanationLanguage)}
                                className="text-sm font-bold text-blue-800 hover:text-blue-950 cursor-pointer hover:underline flex items-center gap-1"
                                title={explanationLanguage === "en" ? "Click to pronounce translation" : "Haz clic para pronunciar traducción"}
                              >
                                {trans.term}
                              </span>

                              {/* Part of Speech code (e.g. "n") */}
                              <span className="text-xs italic text-slate-400 font-semibold select-none">
                                {trans.partOfSpeech}
                              </span>

                              {/* Audio icon for synonym translation term */}
                              <button
                                onClick={() => speakText(trans.term, "en")}
                                className="p-0.5 rounded text-slate-350 hover:text-blue-600 hover:bg-slate-50 transition"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>

                              {/* Info icon styled like in the image */}
                              <span className="text-slate-350" title="Información gramatical">
                                <Info className="h-3.5 w-3.5 stroke-1.5 cursor-pointer hover:text-blue-500" />
                              </span>

                              {/* Optional Frequency tag (often used) */}
                              {trans.frequencyTag && (
                                <span className="text-xs text-slate-400 italic">
                                  {trans.frequencyTag}
                                </span>
                              )}
                            </div>

                            {/* Examples styled directly like Linguee side-by-side layout in the image */}
                            <div className="space-y-2.5">
                              {trans.examples && trans.examples.map((ex, exIdx) => (
                                <div key={exIdx} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 pl-4 hover:bg-slate-50/50 py-1 transition select-all rounded-md">
                                  {/* Left side: Source Language sentence */}
                                  <div className="text-[12px] text-slate-800 leading-relaxed flex items-baseline gap-1.5">
                                    <button
                                      onClick={() => speakText(ex.originalSentence)}
                                      className="p-0.5 text-slate-300 hover:text-slate-600 rounded mt-0.5 shrink-0 transition"
                                      title="Speak Source"
                                    >
                                      <Volume2 className="h-2.5 w-2.5" />
                                    </button>
                                    <span>{ex.originalSentence}</span>
                                  </div>

                                  {/* Right side: Explanation Language sentence */}
                                  <div className="text-[12px] text-blue-900/85 leading-relaxed flex items-baseline gap-1.5 md:pl-1">
                                    <button
                                      onClick={() => speakText(ex.translatedSentence, explanationLanguage)}
                                      className="p-0.5 text-slate-300 hover:text-blue-650 rounded mt-0.5 shrink-0 transition"
                                      title="Speak Translation"
                                    >
                                      <Volume2 className="h-2.5 w-2.5" />
                                    </button>
                                    <span>{ex.translatedSentence}</span>
                                  </div>
                                </div>
                              ))}
                            </div>

                          </div>
                        ))
                      ) : null}
                    </div>
                  </div>

                  {/* LOOKUP SYNONYMS & ANTONYMS CARD */}
                  <div className="p-3.5 bg-sky-50/40 border border-sky-100 rounded-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 pb-2 border-b border-sky-200/40">
                      <span className="text-[9px] font-extrabold text-sky-900 uppercase tracking-widest flex items-center gap-1">
                        <Shuffle className="h-3 w-3 text-sky-700 animate-spin-slow" />
                        {explanationLanguage === "en" ? "Dictionary synonyms and antonyms" : "Sinónimos y antónimos de diccionario"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Synonyms */}
                      <div>
                        <span className="text-[9px] font-bold text-sky-500 uppercase tracking-wider block mb-2">
                          {explanationLanguage === "en" ? "Synonyms" : "Sinónimos"}
                        </span>
                        {analysisResult.synonyms && analysisResult.synonyms.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {analysisResult.synonyms.map((syn, k) => (
                              <span 
                                key={k} 
                                className="text-[10px] font-semibold text-slate-700 bg-white border border-sky-100 px-2.5 py-1 rounded hover:border-sky-250 inline-flex items-center gap-1"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                                {syn}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[11px] text-sky-400 italic">
                            {explanationLanguage === "en" ? "No direct synonyms identified." : "No se identificaron sinónimos directos."}
                          </p>
                        )}
                      </div>

                      {/* Antonyms */}
                      <div>
                        <span className="text-[9px] font-bold text-sky-500 uppercase tracking-wider block mb-2">
                          {explanationLanguage === "en" ? "Antonyms" : "Antónimos"}
                        </span>
                        {analysisResult.antonyms && analysisResult.antonyms.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {analysisResult.antonyms.map((ant, k) => (
                              <span 
                                key={k} 
                                className="text-[10px] font-semibold text-slate-705 bg-white border border-sky-100 px-2.5 py-1 rounded hover:border-sky-250 inline-flex items-center gap-1"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                                {ant}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[11px] text-sky-400 italic">
                            {explanationLanguage === "en" ? "No direct antonyms identified." : "No se identificaron antónimos directos."}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* Minimal footer line */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-bold uppercase mt-6">
                <span>{explanationLanguage === "en" ? "Engine Version" : "Versión de Motor"}</span>
                <span>Gemini 3.5 Flash</span>
              </div>

            </div>
          </div>

        </section>

      </main>

      {/* Footer copyright */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12 py-6 text-center text-xs font-semibold">
        <p>© {new Date().getFullYear()} Ez-plain. Powered by Google Gemini AI. All rights reserved.</p>
      </footer>

      {/* Fullscreen Reader Mode Overlay */}
      {isReaderModeOpen && (
        <div className="fixed inset-0 bg-slate-950/98 backdrop-blur-md z-50 flex flex-col overflow-y-auto text-slate-100 animate-in fade-in duration-200" id="reader-mode-overlay">
          {/* Top navigation/bar */}
          <div className="max-w-5xl w-full mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-blue-400" />
              <span className="font-extrabold text-sm uppercase tracking-wider text-slate-300">
                {explanationLanguage === "en" ? "Focused Reader Mode" : "Modo Lector Enfocado"}
              </span>
            </div>
            
            <button
              onClick={() => {
                setIsReaderModeOpen(false);
                setSelectedWord(null);
                setSelectedWordIndex(null);
              }}
              className="p-2 hover:bg-slate-850 rounded-full transition-all text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900"
              title={explanationLanguage === "en" ? "Close reader mode" : "Cerrar modo lector"}
              id="btn-close-reader"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Reading workspace */}
          <div className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-16 flex flex-col justify-start">
            <div className="mb-8 flex items-center gap-2.5">
              {detectedLang && (
                <div className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
                  <img 
                    src={`https://flagcdn.com/24x18/${detectedLang.languageCode.toLowerCase()}.png`}
                    alt={detectedLang.languageNameEn}
                    className="w-4 h-3 object-cover rounded-sm border border-slate-800"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-bold text-slate-300">
                    {explanationLanguage === "en" ? detectedLang.languageNameEn : detectedLang.languageNameEs}
                  </span>
                </div>
              )}
              <span className="text-xs text-slate-400 italic">
                {explanationLanguage === "en" 
                  ? "Click any word to get the quick linguistic breakdown popup" 
                  : "Haz clic en cualquier palabra para ver la ventana de análisis lingüístico"}
              </span>
            </div>

            {/* Paragraph Text area */}
            <div 
              className="bg-slate-900/40 p-8 md:p-12 rounded-3xl border border-slate-800/60 leading-loose text-slate-100 text-xl md:text-2xl font-serif tracking-wide select-text relative"
              id="reader-text-container"
            >
              {words.map((chunk, index) => {
                if (/^\s+$/.test(chunk)) {
                  return <span key={`reader-space-${index}`}>{chunk}</span>;
                }

                const match = chunk.match(/^([.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]*)(.*?)([.,\/#!$%\^&\*;:{}=\-_`~()«»""'’?¿!¡]*)$/);
                if (!match) {
                  return <span key={`reader-raw-${index}`}>{chunk}</span>;
                }

                const startPunct = match[1];
                const rawWord = match[2];
                const endPunct = match[3];

                if (!rawWord) {
                   return <span key={`reader-punct-only-${index}`}>{chunk}</span>;
                }

                const isCurrentSelection = selectedWordIndex === index;

                return (
                  <span key={`reader-word-token-${index}`} className="inline-block relative">
                    {startPunct}
                    <button
                      onClick={() => handleWordSelect(rawWord, index)}
                      className={`inline-block px-1.5 py-0.5 rounded-md font-serif font-medium transition-all duration-120 cursor-pointer ${
                        isCurrentSelection
                          ? "bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20 ring-2 ring-blue-450"
                          : "hover:bg-slate-800 hover:text-white text-slate-100 border-b border-slate-700/60 hover:border-blue-400"
                      }`}
                    >
                      {rawWord}
                    </button>
                    {endPunct}

                    {/* POPUP: absolute positioning above the word */}
                    {isCurrentSelection && (
                      <div 
                        className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3.5 w-72 bg-slate-900 border border-slate-700 text-slate-100 rounded-xl shadow-2xl p-4 z-50 text-xs text-left normal-case select-none font-sans"
                        id="reader-word-popup"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Triangle arrow */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 w-2.5 h-2.5 bg-slate-900 border-r border-b border-slate-700 rotate-45"></div>

                        {/* Content */}
                        {analysisResult ? (
                          <div className="space-y-2.5 font-sans">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 font-sans">
                              <span className="font-extrabold text-blue-400 text-sm tracking-tight font-sans">{analysisResult.word}</span>
                              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-sans font-bold uppercase tracking-wider">
                                {analysisResult.partOfSpeech}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-x-2.5 gap-y-2 text-[11px] text-slate-300 font-sans">
                              <div className="col-span-2 border-b border-slate-800 pb-1.5 mb-0.5 font-sans">
                                <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-semibold font-sans">
                                  {explanationLanguage === "en" ? "Translation" : "Traducción"}
                                </span>
                                <strong className="text-emerald-400 font-extrabold text-xs block mt-0.5 font-sans">
                                  {analysisResult.translation}
                                </strong>
                              </div>

                              <div className="font-sans">
                                <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-semibold font-sans">
                                  {explanationLanguage === "en" ? "Infinitive" : "Infinitivo"}
                                </span>
                                <span className="font-sans text-slate-200 block text-xs font-semibold mt-0.5">
                                  {analysisResult.baseForm || "-"}
                                </span>
                              </div>

                              {analysisResult.caseUsed && (
                                <div className="font-sans">
                                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-semibold font-sans">
                                    {explanationLanguage === "en" ? "Case" : "Caso"}
                                  </span>
                                  <span className="text-slate-200 font-semibold block capitalize text-xs mt-0.5 font-sans">
                                    {analysisResult.caseUsed}
                                  </span>
                                </div>
                              )}

                              {/* gender if its a noun */}
                              {(analysisResult.partOfSpeech.toLowerCase().includes("noun") || 
                                analysisResult.partOfSpeech.toLowerCase().includes("sustantivo") || 
                                analysisResult.partOfSpeech.toLowerCase().includes("substantiv") ||
                                analysisResult.partOfSpeech.toLowerCase().includes("nombre")) && 
                               analysisResult.genderAndNumber && (
                                <div className="col-span-2 border-t border-slate-800/45 pt-1.5 mt-0.5 font-sans">
                                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-semibold font-sans">
                                    {explanationLanguage === "en" ? "Gender & Number" : "Género y Número"}
                                  </span>
                                  <span className="text-slate-200 font-semibold block capitalize text-xs mt-0.5 font-sans">
                                    {formatGenderPattern(analysisResult.genderAndNumber)}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Close inline button */}
                            <div className="flex justify-end pt-1.5 border-t border-slate-800/60 mt-1 font-sans">
                              <button 
                                onClick={() => {
                                  setSelectedWord(null);
                                  setSelectedWordIndex(null);
                                }}
                                className="text-[10px] text-slate-400 hover:text-white transition-colors font-sans"
                              >
                                {explanationLanguage === "en" ? "Close" : "Cerrar"}
                              </button>
                            </div>
                          </div>
                        ) : analysisError ? (
                          <div className="p-1 font-sans">
                            <p className="text-rose-400 font-semibold text-[11px] leading-snug font-sans">{analysisError}</p>
                            <button 
                              onClick={() => {
                                setSelectedWord(null);
                                setSelectedWordIndex(null);
                              }}
                              className="mt-2 text-[10px] text-slate-400 hover:text-white underline block font-sans"
                            >
                              {explanationLanguage === "en" ? "Dismiss" : "Descartar"}
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 py-2 text-slate-400 font-sans">
                            <Sparkles className="h-3.5 w-3.5 animate-spin text-blue-400" />
                            <span className="font-sans">{explanationLanguage === "en" ? "Analyzing word..." : "Analizando palabra..."}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Offline OCR Document Scanner Modal */}
      {isOcrModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" id="ocr-scanner-modal">
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/30">
                  <Camera className="h-4.5 w-4.5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm tracking-tight text-white">
                    {explanationLanguage === "en" ? "Offline OCR Document Scanner" : "Escáner OCR de Documentos"}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-semibold">
                    {explanationLanguage === "en" ? "Extract words instantly from printed text pages" : "Extrae palabras al instante desde páginas impresas"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  stopCamera();
                  setIsOcrModalOpen(false);
                }}
                className="p-2 hover:bg-slate-800 rounded-full transition-all text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900/50"
                title={explanationLanguage === "en" ? "Close scanner" : "Cerrar escáner"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Document Language Selector */}
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-700">
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {explanationLanguage === "en" ? "Document Text Language:" : "Idioma del texto:"}
                </span>
              </div>
              <select
                value={ocrLanguage}
                onChange={(e) => setOcrLanguage(e.target.value)}
                className="text-xs font-bold bg-white border border-slate-250 rounded-lg px-3 py-1.5 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 text-slate-800"
              >
                <option value="eng">English (eng)</option>
                <option value="deu">German / Deutsch (deu)</option>
                <option value="fra">French / Français (fra)</option>
                <option value="ita">Italian / Italiano (ita)</option>
                <option value="spa">Spanish / Español (spa)</option>
              </select>
            </div>

            {/* Tabs for Image Input */}
            {ocrStatus !== "success" && ocrStatus !== "scanning" && (
              <div className="flex border-b border-slate-100">
                <button
                  onClick={() => {
                    stopCamera();
                    setOcrActiveTab("upload");
                  }}
                  className={`flex-1 py-3 text-center text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                    ocrActiveTab === "upload"
                      ? "border-emerald-600 text-emerald-600 bg-emerald-50/10"
                      : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/50"
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{explanationLanguage === "en" ? "Upload File" : "Subir Archivo"}</span>
                </button>
                <button
                  onClick={() => {
                    setOcrActiveTab("camera");
                    startCamera();
                  }}
                  className={`flex-1 py-3 text-center text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                    ocrActiveTab === "camera"
                      ? "border-emerald-600 text-emerald-600 bg-emerald-50/10"
                      : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/50"
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>{explanationLanguage === "en" ? "Scan from Camera" : "Escanear con Cámara"}</span>
                </button>
              </div>
            )}

            {/* Modal Body / Scanner View */}
            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5 min-h-[300px]">
              {ocrStatus === "scanning" ? (
                /* Scanning Progress Screen */
                <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
                  <Loader2 className="h-10 w-10 text-emerald-600 animate-spin mb-4" />
                  <h4 className="text-sm font-bold text-slate-800 mb-2">
                    {explanationLanguage === "en" ? "Scanning Document..." : "Escaneando Documento..."}
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold mb-6 max-w-sm">
                    {ocrProgressStatus}
                  </p>

                  {/* Progress bar */}
                  <div className="w-full max-w-xs bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-200"
                      style={{ width: `${ocrProgress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600 mt-2">
                    {ocrProgress}%
                  </span>
                </div>
              ) : ocrStatus === "success" ? (
                /* Extracted Results Preview & Edit */
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-100 px-4 py-3 rounded-xl">
                    <Check className="h-4.5 w-4.5 shrink-0" />
                    <span className="text-xs font-bold">
                      {explanationLanguage === "en" 
                        ? "OCR Scan complete! Review and edit the extracted text below before inserting:" 
                        : "¡Escaneo completado! Revisa y edita el texto extraído antes de insertarlo:"}
                    </span>
                  </div>

                  <textarea
                    value={ocrResultText}
                    onChange={(e) => setOcrResultText(e.target.value)}
                    className="flex-1 min-h-[180px] p-4 text-slate-800 text-sm border border-slate-250 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none font-mono leading-relaxed"
                    placeholder={explanationLanguage === "en" ? "Extracted text will appear here..." : "El texto extraído aparecerá aquí..."}
                  />

                  <div className="flex items-center justify-end gap-3 mt-1">
                    <button
                      onClick={() => {
                        setOcrStatus("idle");
                        setOcrResultText("");
                        if (ocrActiveTab === "camera") {
                          startCamera();
                        }
                      }}
                      className="px-4 py-2 border border-slate-200 hover:border-slate-350 text-slate-600 hover:text-slate-800 text-xs font-bold rounded-xl transition"
                    >
                      {explanationLanguage === "en" ? "Scan Another" : "Escanear Otro"}
                    </button>
                    <button
                      onClick={() => {
                        setInputText(ocrResultText);
                        handleTextChange(ocrResultText);
                        stopCamera();
                        setIsOcrModalOpen(false);
                      }}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{explanationLanguage === "en" ? "Insert into text editor" : "Insertar en el editor"}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Idle Select / Upload Screen */
                <div className="flex-1 flex flex-col gap-4">
                  {ocrActiveTab === "upload" ? (
                    /* File Upload Tab Content */
                    <div className="flex-1 flex flex-col gap-4">
                      {ocrImage ? (
                        /* Selected Image Preview */
                        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 p-4 flex flex-col items-center relative">
                          <img 
                            src={ocrImage} 
                            alt="OCR Document Preview" 
                            className="max-h-56 object-contain rounded-xl border border-slate-200 shadow-xs" 
                          />
                          <button
                            onClick={() => setOcrImage(null)}
                            className="absolute top-6 right-6 p-1.5 bg-slate-900/80 hover:bg-slate-900 rounded-full text-white transition-colors"
                            title={explanationLanguage === "en" ? "Remove image" : "Quitar imagen"}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-[11px] text-slate-500 font-semibold mt-3">
                            {explanationLanguage === "en" ? "Ready to run character extraction" : "Listo para extraer caracteres"}
                          </span>
                        </div>
                      ) : (
                        /* Drag and drop target */
                        <div
                          onDragOver={handleDragOver}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className="flex-1 border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/50 hover:bg-emerald-50/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition"
                        >
                          <Upload className="h-10 w-10 text-slate-400 mb-3" />
                          <h5 className="text-xs font-bold text-slate-700 mb-1">
                            {explanationLanguage === "en" ? "Drag & drop image file here" : "Arrastra y suelta tu imagen aquí"}
                          </h5>
                          <p className="text-[10px] text-slate-400 font-semibold mb-4">
                            {explanationLanguage === "en" ? "Supports PNG, JPG, JPEG, WEBP files" : "Soporta formatos PNG, JPG, JPEG, WEBP"}
                          </p>
                          <span className="px-3.5 py-1.5 bg-white border border-slate-200 text-[10px] font-bold text-slate-600 rounded-lg hover:shadow-xs hover:border-slate-300 transition-all">
                            {explanationLanguage === "en" ? "Browse Files" : "Buscar Archivos"}
                          </span>
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange} 
                            accept="image/*" 
                            className="hidden" 
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Live Camera Tab Content */
                    <div className="flex-1 flex flex-col gap-4">
                      {ocrImage ? (
                        /* Captured Camera Image Preview */
                        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 p-4 flex flex-col items-center relative">
                          <img 
                            src={ocrImage} 
                            alt="Captured OCR Preview" 
                            className="max-h-56 object-contain rounded-xl border border-slate-200 shadow-xs" 
                          />
                          <button
                            onClick={() => {
                              setOcrImage(null);
                              startCamera();
                            }}
                            className="absolute top-6 right-6 p-1.5 bg-slate-900/80 hover:bg-slate-900 rounded-full text-white transition-colors"
                            title={explanationLanguage === "en" ? "Retake photo" : "Tomar otra foto"}
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-[11px] text-slate-500 font-semibold mt-3">
                            {explanationLanguage === "en" ? "Captured successfully" : "Capturado correctamente"}
                          </span>
                        </div>
                      ) : (
                        /* Live Webcam feed */
                        <div className="flex-1 flex flex-col bg-slate-950 rounded-2xl overflow-hidden relative border border-slate-800">
                          <video 
                            ref={videoRef} 
                            autoPlay 
                            playsInline 
                            className="w-full h-64 md:h-80 object-cover"
                          />
                          <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center">
                            <button
                              onClick={capturePhoto}
                              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                            >
                              <Camera className="h-4 w-4" />
                              <span>{explanationLanguage === "en" ? "Capture Frame" : "Capturar Foto"}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Run Scan Button */}
                  {ocrImage && (
                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        onClick={() => {
                          setOcrImage(null);
                          if (ocrActiveTab === "camera") {
                            startCamera();
                          }
                        }}
                        className="px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-bold transition"
                      >
                        {explanationLanguage === "en" ? "Reset" : "Reiniciar"}
                      </button>
                      <button
                        onClick={() => handleRunOcr()}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{explanationLanguage === "en" ? "Run OCR Scan" : "Iniciar Escaneo OCR"}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
