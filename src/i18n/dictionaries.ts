import type { Dictionary, Locale } from "./types";

// English legal copy is the canonical version. Non-English dictionaries reuse it
// (see TODO markers per locale). When translations are provided by professional
// reviewers, replace `EN_LEGAL` with per-locale objects.
const EN_LEGAL: Dictionary["legal"] = {
  privacyHeading: "Privacy Policy",
  privacyIntro:
    "This page explains how the private browser-based image compressor handles your files. The short version: it does not upload them.",
  privacySections: [
    {
      title: "Local processing only",
      body:
        "Selected images are decoded, re-encoded, and previewed entirely inside your browser. No image bytes are transmitted to secco.tech servers or any third-party storage owned by us.",
    },
    {
      title: "No accounts, no profiles",
      body:
        "The compressor never asks you to sign in, create a profile, or share an email address. There is no user record to leak.",
    },
    {
      title: "How processing happens locally",
      body:
        "Compression uses WebAssembly codecs and a Web Worker inside your browser tab. Temporary object URLs and memory buffers are created for previews and downloads; closing or refreshing the tab clears them.",
    },
    {
      title: "Third parties",
      body:
        "If Google AdSense or analytics are enabled in the future, those vendors process non-image usage and visitor data according to their own policies. The image bytes you compress are never sent to them.",
    },
    {
      title: "Your responsibility",
      body:
        "You should only compress images you are authorized to handle. Verify the resulting files before publishing them — the tool is provided as-is.",
    },
    {
      title: "Tab lifecycle",
      body:
        "Because all processing is local, closing or refreshing the page clears your selected files and results. Nothing is retained anywhere by us.",
    },
  ],
  privacyDisclaimer:
    "This policy is informational. It is not legal advice and should be reviewed by the site owner before publication.",
  termsHeading: "Terms of Use",
  termsIntro:
    "By using the private browser-based image compressor at secco.tech you agree to the following terms.",
  termsSections: [
    {
      title: "As-is service",
      body:
        "The tool is offered as-is, free, and without warranty of any kind. There is no guarantee of availability, output quality, codec compatibility, or fitness for a particular purpose.",
    },
    {
      title: "No account or payment",
      body:
        "No registration, subscription, or payment is required. There are no usage credits. The service is intended to remain free for as long as it is available.",
    },
    {
      title: "Your responsibility for content",
      body:
        "You are responsible for ensuring you have the right to process every image you compress. You are responsible for reviewing the compressed output before using it.",
    },
    {
      title: "Limitation of liability",
      body:
        "We accept no liability for data loss, quality loss, metadata removal, browser crashes, unsupported formats, or any other consequence of using the tool.",
    },
    {
      title: "Changes and discontinuation",
      body:
        "The service may change at any time, including being modified, restricted, or discontinued without notice.",
    },
  ],
  termsDisclaimer:
    "These terms are informational. They are not legal advice and should be reviewed by the site owner before publication.",
};

const en: Dictionary = {
  meta: {
    homeTitle: "Private Image Compressor | secco.tech",
    homeDescription:
      "Compress images locally in your browser. No upload, no account, no payment, no limits.",
    privacyTitle: "Privacy Policy | Private Image Compressor",
    privacyDescription:
      "Learn how the private browser-based image compressor handles files locally without server uploads.",
    termsTitle: "Terms of Use | Private Image Compressor",
    termsDescription:
      "Read the terms for using the free browser-based image compression tool.",
  },
  hero: {
    eyebrow: "Browser-only image compressor",
    heading: "Compress images privately in your browser.",
    subheading:
      "Drop your images, choose your quality, and make them lighter without uploading them to a server.",
    chips: {
      browserOnly: "Browser-only",
      noUpload: "No upload",
      freeForever: "Free forever",
      noRegistration: "No registration",
    },
    overview:
      "Powered by Squoosh-inspired browser codecs, this tool runs compression locally on your device. Your files stay with you.",
  },
  ads: {
    label: "Advertisement",
    placeholder: "Ad space",
  },
  compressor: {
    dropPrimary: "Drop images here or choose files",
    dropSecondary:
      "JPEG, PNG, and WebP are supported. Compression happens locally in your browser.",
    dropActive: "Release to add these images",
    chooseFiles: "Choose files",
    invalidType: "That file isn't a supported image. Skipped.",
    largeWarning:
      "Very large files may slow your browser. Compression still runs locally.",
    statusPending: "Pending",
    statusCompressing: "Compressing",
    statusComplete: "Done",
    statusFailed: "Failed",
    removeImage: (name: string) => `Remove ${name}`,
    quality: "Quality",
    qualityValue: (value: number) => `${value} of 100`,
    outputFormat: "Output format",
    formats: {
      jpeg: "JPEG",
      png: "PNG",
      webp: "WebP",
      avif: "AVIF",
    },
    avifBadge: "experimental",
    compress: "Compress",
    compressing: "Compressing…",
    clearAll: "Clear all",
    download: "Download",
    downloadAll: "Download all",
    fallbackPreview: "Preview unavailable",
    progress: (done: number, total: number) =>
      `Compressed ${done} of ${total} images.`,
    originalSize: "Original",
    compressedSize: "Compressed",
    savings: (percent: number) => `${percent}% smaller`,
    errorPrefix: "Error:",
    noImagesYet: "Add some images to get started.",
  },
  privacySection: {
    eyebrow: "Privacy & security",
    heading: "Private by design.",
    body:
      "Your images are not uploaded to our server. Compression runs locally in your browser, and you control the final downloads.",
    bullets: [
      "Your images are not uploaded to our server.",
      "Compression runs locally in your browser.",
      "Refreshing or closing the tab clears the current selection.",
      "No registration is required.",
      "You control the final download.",
    ],
    cards: [
      {
        title: "Local processing",
        body:
          "Compression runs on your device using browser-side image tooling.",
      },
      {
        title: "No account",
        body: "No sign-up, login, or user profile is required to compress images.",
      },
      {
        title: "No server storage",
        body: "Selected images are not intentionally sent to secco.tech servers.",
      },
      {
        title: "User-controlled downloads",
        body: "You choose which optimized files to download and keep.",
      },
    ],
  },
  freeSection: {
    eyebrow: "Free & unlimited",
    heading: "Free & unlimited while available.",
    body:
      "This tool does not require registration, payment, subscriptions, or usage credits. You can compress as many images as your browser and device can comfortably handle. It is intended to remain free for as long as it is available.",
    chips: ["No account", "No payment", "No usage credits"],
    disclaimer:
      "Very large batches may be limited by your browser memory, not by an account quota.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Visit secco.tech",
    privacy: "Privacy",
    terms: "Terms",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Language",
  },
  legal: EN_LEGAL,
  theme: {
    toggleLight: "Switch to light theme",
    toggleDark: "Switch to dark theme",
  },
};

// Mandarin Chinese (Simplified)
const zh: Dictionary = {
  ...en,
  meta: {
    homeTitle: "私密图片压缩器 | secco.tech",
    homeDescription: "在浏览器中本地压缩图片。不上传、无账户、不收费、无限制。",
    privacyTitle: "隐私政策 | 私密图片压缩器",
    privacyDescription: "了解这款私密浏览器图片压缩器如何在本地处理文件,无需上传到服务器。",
    termsTitle: "使用条款 | 私密图片压缩器",
    termsDescription: "阅读这款免费浏览器图片压缩工具的使用条款。",
  },
  hero: {
    eyebrow: "纯浏览器图片压缩器",
    heading: "在浏览器中私密地压缩图片。",
    subheading: "拖入图片,选择质量,无需上传到服务器即可让它们更轻量。",
    chips: {
      browserOnly: "仅浏览器",
      noUpload: "不上传",
      freeForever: "永久免费",
      noRegistration: "无需注册",
    },
    overview: "采用 Squoosh 风格的浏览器编解码器,压缩在你的设备上本地运行。文件始终留在你这里。",
  },
  ads: { label: "广告", placeholder: "广告位" },
  compressor: {
    dropPrimary: "把图片拖到这里,或选择文件",
    dropSecondary: "支持 JPEG、PNG、WebP。压缩在你的浏览器中本地完成。",
    dropActive: "松开以添加这些图片",
    chooseFiles: "选择文件",
    invalidType: "该文件不是受支持的图片,已跳过。",
    largeWarning: "超大文件可能会让浏览器变慢。压缩仍然在本地进行。",
    statusPending: "等待中",
    statusCompressing: "压缩中",
    statusComplete: "完成",
    statusFailed: "失败",
    removeImage: (name: string) => `移除 ${name}`,
    quality: "质量",
    qualityValue: (value: number) => `100 中的 ${value}`,
    outputFormat: "输出格式",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "实验性",
    compress: "压缩",
    compressing: "压缩中…",
    clearAll: "清除全部",
    download: "下载",
    downloadAll: "全部下载",
    fallbackPreview: "无法预览",
    progress: (done: number, total: number) => `已压缩 ${total} 张中的 ${done} 张。`,
    originalSize: "原始大小",
    compressedSize: "压缩后",
    savings: (percent: number) => `减少 ${percent}%`,
    errorPrefix: "错误:",
    noImagesYet: "添加一些图片以开始。",
  },
  privacySection: {
    eyebrow: "隐私与安全",
    heading: "为私密而设计。",
    body: "你的图片不会上传到我们的服务器。压缩在你的浏览器中本地运行,最终下载由你掌控。",
    bullets: [
      "你的图片不会上传到我们的服务器。",
      "压缩在你的浏览器中本地运行。",
      "刷新或关闭页面会清除当前选择。",
      "无需注册。",
      "下载由你掌控。",
    ],
    cards: [
      { title: "本地处理", body: "使用浏览器端图像工具在你的设备上进行压缩。" },
      { title: "无需账户", body: "压缩图片无需注册、登录或个人资料。" },
      { title: "无服务器存储", body: "所选图片不会有意发送到 secco.tech 服务器。" },
      { title: "下载由你掌控", body: "你来决定下载和保留哪些优化后的文件。" },
    ],
  },
  freeSection: {
    eyebrow: "免费 & 无限制",
    heading: "在可用期间免费且无限制。",
    body: "本工具不需要注册、付款、订阅或使用额度。你可以压缩任意数量的图片——以你的浏览器和设备能舒适处理为限。它将尽可能长地保持免费。",
    chips: ["无账户", "无付款", "无使用额度"],
    disclaimer: "超大批量可能受限于浏览器内存,而不是任何账户配额。",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "访问 secco.tech",
    privacy: "隐私",
    terms: "条款",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "语言",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for zh
  theme: { toggleLight: "切换到浅色主题", toggleDark: "切换到深色主题" },
};

// Hindi
const hi: Dictionary = {
  ...en,
  meta: {
    homeTitle: "निजी इमेज कंप्रेसर | secco.tech",
    homeDescription:
      "अपने ब्राउज़र में लोकल इमेज कंप्रेस करें। न अपलोड, न खाता, न भुगतान, न सीमा।",
    privacyTitle: "गोपनीयता नीति | निजी इमेज कंप्रेसर",
    privacyDescription:
      "जानें कि यह निजी ब्राउज़र-आधारित इमेज कंप्रेसर बिना सर्वर अपलोड के फ़ाइलें कैसे संभालता है।",
    termsTitle: "उपयोग की शर्तें | निजी इमेज कंप्रेसर",
    termsDescription: "मुफ़्त ब्राउज़र-आधारित इमेज कंप्रेशन टूल की शर्तें पढ़ें।",
  },
  hero: {
    eyebrow: "केवल ब्राउज़र इमेज कंप्रेसर",
    heading: "अपने ब्राउज़र में निजी रूप से इमेज कंप्रेस करें।",
    subheading:
      "अपनी इमेज छोड़ें, गुणवत्ता चुनें, और सर्वर पर अपलोड किए बिना उन्हें हल्का बनाएं।",
    chips: {
      browserOnly: "केवल ब्राउज़र",
      noUpload: "कोई अपलोड नहीं",
      freeForever: "हमेशा मुफ़्त",
      noRegistration: "रजिस्ट्रेशन नहीं",
    },
    overview:
      "Squoosh-प्रेरित ब्राउज़र कोडेक्स द्वारा संचालित, यह टूल आपके डिवाइस पर लोकल रूप से चलता है। आपकी फ़ाइलें आपके पास रहती हैं।",
  },
  ads: { label: "विज्ञापन", placeholder: "विज्ञापन स्थान" },
  compressor: {
    dropPrimary: "इमेज यहाँ छोड़ें या फ़ाइलें चुनें",
    dropSecondary:
      "JPEG, PNG, और WebP समर्थित हैं। कंप्रेशन आपके ब्राउज़र में लोकल रूप से होता है।",
    dropActive: "इन इमेज को जोड़ने के लिए छोड़ें",
    chooseFiles: "फ़ाइलें चुनें",
    invalidType: "यह फ़ाइल समर्थित इमेज नहीं है। छोड़ी गई।",
    largeWarning: "बहुत बड़ी फ़ाइलें आपके ब्राउज़र को धीमा कर सकती हैं। कंप्रेशन फिर भी लोकल चलता है।",
    statusPending: "प्रतीक्षित",
    statusCompressing: "कंप्रेस हो रहा है",
    statusComplete: "पूरा",
    statusFailed: "विफल",
    removeImage: (name: string) => `${name} हटाएँ`,
    quality: "गुणवत्ता",
    qualityValue: (value: number) => `100 में से ${value}`,
    outputFormat: "आउटपुट फ़ॉर्मेट",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "प्रायोगिक",
    compress: "कंप्रेस करें",
    compressing: "कंप्रेस हो रहा है…",
    clearAll: "सभी साफ़ करें",
    download: "डाउनलोड",
    downloadAll: "सभी डाउनलोड करें",
    fallbackPreview: "पूर्वावलोकन उपलब्ध नहीं",
    progress: (done: number, total: number) => `${total} में से ${done} इमेज कंप्रेस की गईं।`,
    originalSize: "मूल",
    compressedSize: "कंप्रेस्ड",
    savings: (percent: number) => `${percent}% छोटा`,
    errorPrefix: "त्रुटि:",
    noImagesYet: "शुरू करने के लिए कुछ इमेज जोड़ें।",
  },
  privacySection: {
    eyebrow: "गोपनीयता और सुरक्षा",
    heading: "डिज़ाइन से निजी।",
    body: "आपकी इमेज हमारे सर्वर पर अपलोड नहीं होतीं। कंप्रेशन आपके ब्राउज़र में लोकल रूप से चलता है, और अंतिम डाउनलोड आप नियंत्रित करते हैं।",
    bullets: [
      "आपकी इमेज हमारे सर्वर पर अपलोड नहीं होतीं।",
      "कंप्रेशन आपके ब्राउज़र में लोकल रूप से चलता है।",
      "टैब रिफ्रेश या बंद करने पर वर्तमान चयन साफ़ हो जाता है।",
      "रजिस्ट्रेशन की ज़रूरत नहीं।",
      "अंतिम डाउनलोड आप नियंत्रित करते हैं।",
    ],
    cards: [
      { title: "लोकल प्रोसेसिंग", body: "ब्राउज़र-साइड इमेज टूलिंग का उपयोग करके आपके डिवाइस पर कंप्रेशन।" },
      { title: "कोई खाता नहीं", body: "इमेज कंप्रेस करने के लिए साइन-अप, लॉगिन या प्रोफ़ाइल की ज़रूरत नहीं।" },
      { title: "सर्वर पर स्टोरेज नहीं", body: "चयनित इमेज जानबूझकर secco.tech सर्वर पर नहीं भेजी जातीं।" },
      { title: "उपयोगकर्ता-नियंत्रित डाउनलोड", body: "आप तय करते हैं कि कौन सी ऑप्टिमाइज़्ड फ़ाइलें डाउनलोड करनी हैं।" },
    ],
  },
  freeSection: {
    eyebrow: "मुफ़्त और असीमित",
    heading: "उपलब्ध रहते मुफ़्त और असीमित।",
    body: "यह टूल रजिस्ट्रेशन, भुगतान, सब्सक्रिप्शन या उपयोग क्रेडिट की मांग नहीं करता। आप उतनी इमेज कंप्रेस कर सकते हैं जितनी आपका ब्राउज़र और डिवाइस संभाल सके। इसे जब तक संभव है, मुफ़्त रखने का इरादा है।",
    chips: ["कोई खाता नहीं", "कोई भुगतान नहीं", "कोई उपयोग क्रेडिट नहीं"],
    disclaimer: "बहुत बड़े बैच आपके ब्राउज़र की मेमोरी से सीमित हो सकते हैं, न कि किसी खाते की कोटा से।",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech पर जाएँ",
    privacy: "गोपनीयता",
    terms: "शर्तें",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "भाषा",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for hi
  theme: { toggleLight: "लाइट थीम पर स्विच करें", toggleDark: "डार्क थीम पर स्विच करें" },
};

// Spanish
const es: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compresor de imágenes privado | secco.tech",
    homeDescription:
      "Comprime imágenes localmente en tu navegador. Sin subida, sin cuenta, sin pago, sin límites.",
    privacyTitle: "Política de privacidad | Compresor de imágenes privado",
    privacyDescription:
      "Conoce cómo el compresor privado basado en el navegador maneja los archivos localmente, sin subirlos a un servidor.",
    termsTitle: "Términos de uso | Compresor de imágenes privado",
    termsDescription:
      "Lee los términos para usar la herramienta gratuita de compresión de imágenes basada en el navegador.",
  },
  hero: {
    eyebrow: "Compresor de imágenes solo en el navegador",
    heading: "Comprime imágenes de forma privada en tu navegador.",
    subheading:
      "Suelta tus imágenes, elige la calidad y hazlas más ligeras sin subirlas a un servidor.",
    chips: {
      browserOnly: "Solo navegador",
      noUpload: "Sin subida",
      freeForever: "Gratis para siempre",
      noRegistration: "Sin registro",
    },
    overview:
      "Impulsado por códecs de navegador inspirados en Squoosh, esta herramienta ejecuta la compresión localmente en tu dispositivo. Tus archivos se quedan contigo.",
  },
  ads: { label: "Publicidad", placeholder: "Espacio publicitario" },
  compressor: {
    dropPrimary: "Suelta imágenes aquí o elige archivos",
    dropSecondary:
      "JPEG, PNG y WebP son compatibles. La compresión ocurre localmente en tu navegador.",
    dropActive: "Suelta para añadir estas imágenes",
    chooseFiles: "Elegir archivos",
    invalidType: "Ese archivo no es una imagen compatible. Se omitió.",
    largeWarning:
      "Los archivos muy grandes pueden ralentizar tu navegador. La compresión sigue siendo local.",
    statusPending: "En espera",
    statusCompressing: "Comprimiendo",
    statusComplete: "Listo",
    statusFailed: "Falló",
    removeImage: (name: string) => `Eliminar ${name}`,
    quality: "Calidad",
    qualityValue: (value: number) => `${value} de 100`,
    outputFormat: "Formato de salida",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "experimental",
    compress: "Comprimir",
    compressing: "Comprimiendo…",
    clearAll: "Limpiar todo",
    download: "Descargar",
    downloadAll: "Descargar todo",
    fallbackPreview: "Vista previa no disponible",
    progress: (done: number, total: number) => `Comprimidas ${done} de ${total} imágenes.`,
    originalSize: "Original",
    compressedSize: "Comprimido",
    savings: (percent: number) => `${percent}% más pequeño`,
    errorPrefix: "Error:",
    noImagesYet: "Añade algunas imágenes para empezar.",
  },
  privacySection: {
    eyebrow: "Privacidad y seguridad",
    heading: "Privado por diseño.",
    body:
      "Tus imágenes no se suben a nuestro servidor. La compresión ocurre localmente en tu navegador y tú controlas las descargas finales.",
    bullets: [
      "Tus imágenes no se suben a nuestro servidor.",
      "La compresión ocurre localmente en tu navegador.",
      "Refrescar o cerrar la pestaña borra la selección actual.",
      "No se requiere registro.",
      "Tú controlas las descargas finales.",
    ],
    cards: [
      { title: "Procesamiento local", body: "La compresión se ejecuta en tu dispositivo con herramientas del navegador." },
      { title: "Sin cuenta", body: "No se requiere registro, inicio de sesión ni perfil para comprimir imágenes." },
      { title: "Sin almacenamiento en servidor", body: "Las imágenes no se envían intencionalmente a los servidores de secco.tech." },
      { title: "Descargas controladas por el usuario", body: "Tú eliges qué archivos optimizados descargar y guardar." },
    ],
  },
  freeSection: {
    eyebrow: "Gratis e ilimitado",
    heading: "Gratis e ilimitado mientras esté disponible.",
    body: "Esta herramienta no requiere registro, pago, suscripciones ni créditos de uso. Puedes comprimir tantas imágenes como tu navegador y dispositivo puedan manejar cómodamente. La intención es que siga siendo gratis mientras esté disponible.",
    chips: ["Sin cuenta", "Sin pago", "Sin créditos de uso"],
    disclaimer: "Los lotes muy grandes pueden estar limitados por la memoria de tu navegador, no por una cuota de cuenta.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Visitar secco.tech",
    privacy: "Privacidad",
    terms: "Términos",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Idioma",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for es
  theme: { toggleLight: "Cambiar a tema claro", toggleDark: "Cambiar a tema oscuro" },
};

// French
const fr: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compresseur d'images privé | secco.tech",
    homeDescription:
      "Compressez des images localement dans votre navigateur. Pas d'envoi, pas de compte, pas de paiement, pas de limites.",
    privacyTitle: "Politique de confidentialité | Compresseur d'images privé",
    privacyDescription:
      "Découvrez comment le compresseur d'images privé basé sur le navigateur gère vos fichiers localement, sans téléversement.",
    termsTitle: "Conditions d'utilisation | Compresseur d'images privé",
    termsDescription:
      "Lisez les conditions d'utilisation de l'outil gratuit de compression d'images basé sur le navigateur.",
  },
  hero: {
    eyebrow: "Compresseur d'images uniquement dans le navigateur",
    heading: "Compressez vos images en privé dans votre navigateur.",
    subheading:
      "Déposez vos images, choisissez la qualité et allégez-les sans les envoyer à un serveur.",
    chips: {
      browserOnly: "Navigateur uniquement",
      noUpload: "Aucun envoi",
      freeForever: "Gratuit à vie",
      noRegistration: "Sans inscription",
    },
    overview:
      "Propulsé par des codecs de navigateur inspirés de Squoosh, cet outil exécute la compression localement sur votre appareil. Vos fichiers restent chez vous.",
  },
  ads: { label: "Publicité", placeholder: "Espace publicitaire" },
  compressor: {
    dropPrimary: "Déposez vos images ici ou choisissez des fichiers",
    dropSecondary:
      "JPEG, PNG et WebP sont pris en charge. La compression se fait localement dans votre navigateur.",
    dropActive: "Relâchez pour ajouter ces images",
    chooseFiles: "Choisir des fichiers",
    invalidType: "Ce fichier n'est pas une image prise en charge. Ignoré.",
    largeWarning:
      "Les très gros fichiers peuvent ralentir votre navigateur. La compression reste locale.",
    statusPending: "En attente",
    statusCompressing: "Compression",
    statusComplete: "Terminé",
    statusFailed: "Échec",
    removeImage: (name: string) => `Supprimer ${name}`,
    quality: "Qualité",
    qualityValue: (value: number) => `${value} sur 100`,
    outputFormat: "Format de sortie",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "expérimental",
    compress: "Compresser",
    compressing: "Compression…",
    clearAll: "Tout effacer",
    download: "Télécharger",
    downloadAll: "Tout télécharger",
    fallbackPreview: "Aperçu indisponible",
    progress: (done: number, total: number) => `${done} sur ${total} images compressées.`,
    originalSize: "Original",
    compressedSize: "Compressé",
    savings: (percent: number) => `${percent} % plus petit`,
    errorPrefix: "Erreur :",
    noImagesYet: "Ajoutez quelques images pour commencer.",
  },
  privacySection: {
    eyebrow: "Confidentialité et sécurité",
    heading: "Privé par conception.",
    body:
      "Vos images ne sont pas téléversées sur notre serveur. La compression se fait localement dans votre navigateur et vous contrôlez les téléchargements finaux.",
    bullets: [
      "Vos images ne sont pas téléversées sur notre serveur.",
      "La compression se fait localement dans votre navigateur.",
      "Actualiser ou fermer l'onglet efface la sélection actuelle.",
      "Aucune inscription n'est requise.",
      "Vous contrôlez les téléchargements finaux.",
    ],
    cards: [
      { title: "Traitement local", body: "La compression utilise des outils d'image côté navigateur sur votre appareil." },
      { title: "Aucun compte", body: "Aucune inscription, connexion ou profil n'est requis pour compresser." },
      { title: "Aucun stockage serveur", body: "Les images ne sont pas intentionnellement envoyées aux serveurs secco.tech." },
      { title: "Téléchargements contrôlés", body: "Vous choisissez les fichiers optimisés à télécharger et conserver." },
    ],
  },
  freeSection: {
    eyebrow: "Gratuit et illimité",
    heading: "Gratuit et illimité tant qu'il est disponible.",
    body: "Cet outil ne nécessite ni inscription, ni paiement, ni abonnement, ni crédits d'utilisation. Vous pouvez compresser autant d'images que votre navigateur et votre appareil peuvent gérer confortablement. L'intention est qu'il reste gratuit aussi longtemps que possible.",
    chips: ["Aucun compte", "Aucun paiement", "Aucun crédit d'utilisation"],
    disclaimer: "Les très grands lots peuvent être limités par la mémoire de votre navigateur, pas par un quota.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Visiter secco.tech",
    privacy: "Confidentialité",
    terms: "Conditions",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Langue",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for fr
  theme: { toggleLight: "Passer au thème clair", toggleDark: "Passer au thème sombre" },
};

// Arabic (RTL)
const ar: Dictionary = {
  ...en,
  meta: {
    homeTitle: "ضاغط صور خاص | secco.tech",
    homeDescription:
      "اضغط الصور محليًا في متصفحك. بدون رفع، بدون حساب، بدون دفع، بدون حدود.",
    privacyTitle: "سياسة الخصوصية | ضاغط صور خاص",
    privacyDescription:
      "تعرّف على كيفية تعامل ضاغط الصور الخاص المعتمد على المتصفح مع ملفاتك محليًا دون رفعها.",
    termsTitle: "شروط الاستخدام | ضاغط صور خاص",
    termsDescription: "اقرأ شروط استخدام أداة ضغط الصور المجانية المعتمدة على المتصفح.",
  },
  hero: {
    eyebrow: "ضاغط صور يعمل بالمتصفح فقط",
    heading: "اضغط صورك بخصوصية في متصفحك.",
    subheading:
      "أفلِت صورك، اختر الجودة، واجعلها أخف دون رفعها إلى أي خادم.",
    chips: {
      browserOnly: "في المتصفح فقط",
      noUpload: "بدون رفع",
      freeForever: "مجاني للأبد",
      noRegistration: "بدون تسجيل",
    },
    overview:
      "مدعوم بترميزات متصفح مستوحاة من Squoosh، تعمل هذه الأداة على ضغط الصور محليًا على جهازك. تبقى ملفاتك معك.",
  },
  ads: { label: "إعلان", placeholder: "مساحة إعلانية" },
  compressor: {
    dropPrimary: "أفلِت الصور هنا أو اختر الملفات",
    dropSecondary: "JPEG و PNG و WebP مدعومة. الضغط يتم محليًا داخل متصفحك.",
    dropActive: "أفلِت لإضافة هذه الصور",
    chooseFiles: "اختيار الملفات",
    invalidType: "هذا الملف ليس صورة مدعومة. تم تخطيه.",
    largeWarning: "قد تُبطئ الملفات الضخمة متصفحك. لا يزال الضغط محليًا.",
    statusPending: "في الانتظار",
    statusCompressing: "جاري الضغط",
    statusComplete: "تم",
    statusFailed: "فشل",
    removeImage: (name: string) => `إزالة ${name}`,
    quality: "الجودة",
    qualityValue: (value: number) => `${value} من 100`,
    outputFormat: "صيغة الإخراج",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "تجريبي",
    compress: "ضغط",
    compressing: "جاري الضغط…",
    clearAll: "مسح الكل",
    download: "تنزيل",
    downloadAll: "تنزيل الكل",
    fallbackPreview: "المعاينة غير متاحة",
    progress: (done: number, total: number) => `تم ضغط ${done} من أصل ${total} صور.`,
    originalSize: "الأصلي",
    compressedSize: "المضغوط",
    savings: (percent: number) => `أصغر بنسبة ${percent}٪`,
    errorPrefix: "خطأ:",
    noImagesYet: "أضف بعض الصور للبدء.",
  },
  privacySection: {
    eyebrow: "الخصوصية والأمان",
    heading: "خاص بحكم التصميم.",
    body: "لا يتم رفع صورك إلى خادمنا. الضغط يتم محليًا في متصفحك، وأنت تتحكم في التنزيلات النهائية.",
    bullets: [
      "لا يتم رفع صورك إلى خادمنا.",
      "الضغط يتم محليًا في متصفحك.",
      "تحديث أو إغلاق التبويب يمسح التحديد الحالي.",
      "لا يلزم التسجيل.",
      "أنت تتحكم بالتنزيل النهائي.",
    ],
    cards: [
      { title: "معالجة محلية", body: "يجري الضغط على جهازك باستخدام أدوات الصور داخل المتصفح." },
      { title: "بدون حساب", body: "لا تسجيل ولا تسجيل دخول ولا ملف شخصي مطلوب لضغط الصور." },
      { title: "بدون تخزين على الخادم", body: "لا تُرسل الصور المختارة عمدًا إلى خوادم secco.tech." },
      { title: "تنزيلات يتحكم بها المستخدم", body: "أنت تختار الملفات المُحسّنة التي تنزّلها وتحتفظ بها." },
    ],
  },
  freeSection: {
    eyebrow: "مجاني وغير محدود",
    heading: "مجاني وغير محدود ما دام متاحًا.",
    body: "هذه الأداة لا تتطلب تسجيلًا ولا دفعًا ولا اشتراكات ولا رصيد استخدام. يمكنك ضغط ما يقدر متصفحك وجهازك على التعامل معه براحة. يُقصد أن تبقى مجانية ما دامت متاحة.",
    chips: ["بدون حساب", "بدون دفع", "بدون رصيد استخدام"],
    disclaimer: "قد تكون الحزم الكبيرة جدًا محدودة بذاكرة متصفحك، لا بحصة حساب.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "زيارة secco.tech",
    privacy: "الخصوصية",
    terms: "الشروط",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "اللغة",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ar
  theme: { toggleLight: "التبديل إلى السمة الفاتحة", toggleDark: "التبديل إلى السمة الداكنة" },
};

// Bengali
const bn: Dictionary = {
  ...en,
  meta: {
    homeTitle: "ব্যক্তিগত ইমেজ কম্প্রেসর | secco.tech",
    homeDescription:
      "আপনার ব্রাউজারে স্থানীয়ভাবে ছবি কম্প্রেস করুন। কোনো আপলোড নেই, কোনো অ্যাকাউন্ট নেই, কোনো পেমেন্ট নেই, কোনো সীমা নেই।",
    privacyTitle: "গোপনীয়তা নীতি | ব্যক্তিগত ইমেজ কম্প্রেসর",
    privacyDescription:
      "জানুন কীভাবে এই ব্যক্তিগত ব্রাউজার-ভিত্তিক ইমেজ কম্প্রেসর সার্ভারে আপলোড ছাড়াই ফাইল হ্যান্ডল করে।",
    termsTitle: "ব্যবহারের শর্তাবলী | ব্যক্তিগত ইমেজ কম্প্রেসর",
    termsDescription: "ফ্রি ব্রাউজার-ভিত্তিক ইমেজ কম্প্রেশন টুল ব্যবহারের শর্তাবলী পড়ুন।",
  },
  hero: {
    eyebrow: "শুধু ব্রাউজারের ইমেজ কম্প্রেসর",
    heading: "আপনার ব্রাউজারে ব্যক্তিগতভাবে ছবি কম্প্রেস করুন।",
    subheading:
      "ছবিগুলো ফেলুন, কোয়ালিটি বেছে নিন, এবং সার্ভারে আপলোড না করেই হালকা করুন।",
    chips: {
      browserOnly: "শুধু ব্রাউজার",
      noUpload: "কোনো আপলোড নেই",
      freeForever: "চিরকাল ফ্রি",
      noRegistration: "নিবন্ধন নেই",
    },
    overview:
      "Squoosh-অনুপ্রাণিত ব্রাউজার কোডেক দ্বারা চালিত, এই টুল আপনার ডিভাইসে স্থানীয়ভাবে চলে। আপনার ফাইল আপনার কাছেই থাকে।",
  },
  ads: { label: "বিজ্ঞাপন", placeholder: "বিজ্ঞাপন স্থান" },
  compressor: {
    dropPrimary: "এখানে ছবি ফেলুন বা ফাইল বেছে নিন",
    dropSecondary: "JPEG, PNG, এবং WebP সমর্থিত। কম্প্রেশন আপনার ব্রাউজারে স্থানীয়ভাবে ঘটে।",
    dropActive: "এই ছবিগুলো যোগ করতে ছেড়ে দিন",
    chooseFiles: "ফাইল বেছে নিন",
    invalidType: "এই ফাইল সমর্থিত ছবি নয়। বাদ দেওয়া হয়েছে।",
    largeWarning: "খুব বড় ফাইল আপনার ব্রাউজারকে ধীর করতে পারে। কম্প্রেশন তবুও স্থানীয়।",
    statusPending: "অপেক্ষমাণ",
    statusCompressing: "কম্প্রেস হচ্ছে",
    statusComplete: "সম্পন্ন",
    statusFailed: "ব্যর্থ",
    removeImage: (name: string) => `${name} সরান`,
    quality: "কোয়ালিটি",
    qualityValue: (value: number) => `১০০-এর মধ্যে ${value}`,
    outputFormat: "আউটপুট ফরম্যাট",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "পরীক্ষামূলক",
    compress: "কম্প্রেস করুন",
    compressing: "কম্প্রেস হচ্ছে…",
    clearAll: "সব মুছুন",
    download: "ডাউনলোড",
    downloadAll: "সব ডাউনলোড",
    fallbackPreview: "প্রিভিউ পাওয়া যাচ্ছে না",
    progress: (done: number, total: number) => `${total}-এর মধ্যে ${done}টি ছবি কম্প্রেস হয়েছে।`,
    originalSize: "মূল",
    compressedSize: "কম্প্রেস্ড",
    savings: (percent: number) => `${percent}% ছোট`,
    errorPrefix: "ত্রুটি:",
    noImagesYet: "শুরু করতে কিছু ছবি যোগ করুন।",
  },
  privacySection: {
    eyebrow: "গোপনীয়তা ও নিরাপত্তা",
    heading: "ডিজাইন থেকেই ব্যক্তিগত।",
    body: "আপনার ছবি আমাদের সার্ভারে আপলোড হয় না। কম্প্রেশন আপনার ব্রাউজারে স্থানীয়ভাবে চলে, এবং চূড়ান্ত ডাউনলোড আপনি নিয়ন্ত্রণ করেন।",
    bullets: [
      "আপনার ছবি আমাদের সার্ভারে আপলোড হয় না।",
      "কম্প্রেশন আপনার ব্রাউজারে স্থানীয়ভাবে চলে।",
      "ট্যাব রিফ্রেশ বা বন্ধ করলে বর্তমান নির্বাচন মুছে যায়।",
      "নিবন্ধন প্রয়োজন নেই।",
      "চূড়ান্ত ডাউনলোড আপনি নিয়ন্ত্রণ করেন।",
    ],
    cards: [
      { title: "স্থানীয় প্রসেসিং", body: "ব্রাউজার-সাইড ইমেজ টুলিং ব্যবহার করে আপনার ডিভাইসে কম্প্রেশন।" },
      { title: "কোনো অ্যাকাউন্ট নেই", body: "ছবি কম্প্রেস করতে সাইন-আপ, লগইন বা প্রোফাইল প্রয়োজন নেই।" },
      { title: "সার্ভার স্টোরেজ নেই", body: "নির্বাচিত ছবি ইচ্ছাকৃতভাবে secco.tech সার্ভারে পাঠানো হয় না।" },
      { title: "ব্যবহারকারী-নিয়ন্ত্রিত ডাউনলোড", body: "আপনি বেছে নেন কোন অপ্টিমাইজ করা ফাইল ডাউনলোড ও রাখবেন।" },
    ],
  },
  freeSection: {
    eyebrow: "ফ্রি ও সীমাহীন",
    heading: "যতদিন উপলব্ধ, ফ্রি ও সীমাহীন।",
    body: "এই টুলের জন্য নিবন্ধন, পেমেন্ট, সাবস্ক্রিপশন বা ব্যবহার ক্রেডিট লাগে না। আপনার ব্রাউজার ও ডিভাইস স্বাচ্ছন্দ্যে যত ছবি সামলাতে পারে, তত কম্প্রেস করতে পারবেন। যতদিন সম্ভব এটি ফ্রি রাখার পরিকল্পনা।",
    chips: ["কোনো অ্যাকাউন্ট নেই", "কোনো পেমেন্ট নেই", "কোনো ব্যবহার ক্রেডিট নেই"],
    disclaimer: "খুব বড় ব্যাচ আপনার ব্রাউজার মেমরির দ্বারা সীমিত হতে পারে, অ্যাকাউন্ট কোটার দ্বারা নয়।",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech-এ যান",
    privacy: "গোপনীয়তা",
    terms: "শর্তাবলী",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "ভাষা",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for bn
  theme: { toggleLight: "লাইট থিমে স্যুইচ করুন", toggleDark: "ডার্ক থিমে স্যুইচ করুন" },
};

// Portuguese
const pt: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compressor de imagens privado | secco.tech",
    homeDescription:
      "Comprima imagens localmente no seu navegador. Sem upload, sem conta, sem pagamento, sem limites.",
    privacyTitle: "Política de privacidade | Compressor de imagens privado",
    privacyDescription:
      "Saiba como o compressor de imagens privado baseado no navegador lida com seus arquivos localmente, sem upload.",
    termsTitle: "Termos de uso | Compressor de imagens privado",
    termsDescription:
      "Leia os termos para usar a ferramenta gratuita de compressão de imagens baseada no navegador.",
  },
  hero: {
    eyebrow: "Compressor de imagens só no navegador",
    heading: "Comprima imagens de forma privada no seu navegador.",
    subheading:
      "Solte suas imagens, escolha a qualidade e deixe-as mais leves sem enviá-las para um servidor.",
    chips: {
      browserOnly: "Só no navegador",
      noUpload: "Sem upload",
      freeForever: "Grátis para sempre",
      noRegistration: "Sem cadastro",
    },
    overview:
      "Movido por codecs de navegador inspirados no Squoosh, esta ferramenta roda a compressão localmente no seu dispositivo. Seus arquivos ficam com você.",
  },
  ads: { label: "Publicidade", placeholder: "Espaço de anúncio" },
  compressor: {
    dropPrimary: "Solte as imagens aqui ou escolha arquivos",
    dropSecondary:
      "JPEG, PNG e WebP são suportados. A compressão acontece localmente no seu navegador.",
    dropActive: "Solte para adicionar essas imagens",
    chooseFiles: "Escolher arquivos",
    invalidType: "Esse arquivo não é uma imagem suportada. Ignorado.",
    largeWarning:
      "Arquivos muito grandes podem deixar seu navegador lento. A compressão continua local.",
    statusPending: "Pendente",
    statusCompressing: "Comprimindo",
    statusComplete: "Concluído",
    statusFailed: "Falhou",
    removeImage: (name: string) => `Remover ${name}`,
    quality: "Qualidade",
    qualityValue: (value: number) => `${value} de 100`,
    outputFormat: "Formato de saída",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "experimental",
    compress: "Comprimir",
    compressing: "Comprimindo…",
    clearAll: "Limpar tudo",
    download: "Baixar",
    downloadAll: "Baixar tudo",
    fallbackPreview: "Pré-visualização indisponível",
    progress: (done: number, total: number) => `${done} de ${total} imagens comprimidas.`,
    originalSize: "Original",
    compressedSize: "Comprimido",
    savings: (percent: number) => `${percent}% menor`,
    errorPrefix: "Erro:",
    noImagesYet: "Adicione algumas imagens para começar.",
  },
  privacySection: {
    eyebrow: "Privacidade e segurança",
    heading: "Privado por design.",
    body: "Suas imagens não são enviadas para o nosso servidor. A compressão acontece localmente no seu navegador, e você controla os downloads finais.",
    bullets: [
      "Suas imagens não são enviadas para o nosso servidor.",
      "A compressão acontece localmente no seu navegador.",
      "Atualizar ou fechar a aba apaga a seleção atual.",
      "Nenhum cadastro é necessário.",
      "Você controla o download final.",
    ],
    cards: [
      { title: "Processamento local", body: "A compressão roda no seu dispositivo usando ferramentas de imagem do navegador." },
      { title: "Sem conta", body: "Nenhum cadastro, login ou perfil é necessário para comprimir imagens." },
      { title: "Sem armazenamento em servidor", body: "As imagens selecionadas não são intencionalmente enviadas para servidores da secco.tech." },
      { title: "Downloads controlados", body: "Você decide quais arquivos otimizados baixar e guardar." },
    ],
  },
  freeSection: {
    eyebrow: "Grátis e ilimitado",
    heading: "Grátis e ilimitado enquanto estiver disponível.",
    body: "Esta ferramenta não exige cadastro, pagamento, assinatura ou créditos de uso. Você pode comprimir quantas imagens seu navegador e dispositivo conseguirem lidar com conforto. A intenção é mantê-la gratuita pelo máximo de tempo possível.",
    chips: ["Sem conta", "Sem pagamento", "Sem créditos de uso"],
    disclaimer: "Lotes muito grandes podem ser limitados pela memória do seu navegador, não por uma cota de conta.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Visitar secco.tech",
    privacy: "Privacidade",
    terms: "Termos",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Idioma",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for pt
  theme: { toggleLight: "Mudar para tema claro", toggleDark: "Mudar para tema escuro" },
};

// Russian
const ru: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Приватный сжиматель изображений | secco.tech",
    homeDescription:
      "Сжимайте изображения локально в браузере. Без загрузки, без аккаунта, без оплаты, без ограничений.",
    privacyTitle: "Политика конфиденциальности | Приватный сжиматель изображений",
    privacyDescription:
      "Узнайте, как браузерный сжиматель изображений обрабатывает ваши файлы локально, без отправки на сервер.",
    termsTitle: "Условия использования | Приватный сжиматель изображений",
    termsDescription: "Прочтите условия использования бесплатного браузерного инструмента сжатия.",
  },
  hero: {
    eyebrow: "Только браузерный сжиматель",
    heading: "Сжимайте изображения приватно прямо в браузере.",
    subheading: "Бросьте изображения, выберите качество и сделайте их легче — без отправки на сервер.",
    chips: {
      browserOnly: "Только в браузере",
      noUpload: "Без загрузки",
      freeForever: "Бесплатно навсегда",
      noRegistration: "Без регистрации",
    },
    overview:
      "На основе браузерных кодеков в духе Squoosh инструмент сжимает локально на вашем устройстве. Ваши файлы остаются у вас.",
  },
  ads: { label: "Реклама", placeholder: "Рекламное место" },
  compressor: {
    dropPrimary: "Перетащите изображения сюда или выберите файлы",
    dropSecondary: "Поддерживаются JPEG, PNG и WebP. Сжатие происходит локально в браузере.",
    dropActive: "Отпустите, чтобы добавить эти изображения",
    chooseFiles: "Выбрать файлы",
    invalidType: "Этот файл не поддерживается. Пропущен.",
    largeWarning: "Очень большие файлы могут замедлить браузер. Сжатие всё равно локальное.",
    statusPending: "В очереди",
    statusCompressing: "Сжимается",
    statusComplete: "Готово",
    statusFailed: "Ошибка",
    removeImage: (name: string) => `Удалить ${name}`,
    quality: "Качество",
    qualityValue: (value: number) => `${value} из 100`,
    outputFormat: "Формат вывода",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "экспериментально",
    compress: "Сжать",
    compressing: "Сжимаем…",
    clearAll: "Очистить всё",
    download: "Скачать",
    downloadAll: "Скачать всё",
    fallbackPreview: "Превью недоступно",
    progress: (done: number, total: number) => `Сжато ${done} из ${total} изображений.`,
    originalSize: "Оригинал",
    compressedSize: "Сжатый",
    savings: (percent: number) => `Меньше на ${percent}%`,
    errorPrefix: "Ошибка:",
    noImagesYet: "Добавьте изображения, чтобы начать.",
  },
  privacySection: {
    eyebrow: "Приватность и безопасность",
    heading: "Приватно по умолчанию.",
    body: "Ваши изображения не отправляются на наш сервер. Сжатие происходит локально в браузере, а итоговую загрузку контролируете вы.",
    bullets: [
      "Ваши изображения не отправляются на наш сервер.",
      "Сжатие происходит локально в браузере.",
      "Обновление или закрытие вкладки очищает текущую подборку.",
      "Регистрация не нужна.",
      "Итоговую загрузку контролируете вы.",
    ],
    cards: [
      { title: "Локальная обработка", body: "Сжатие выполняется на вашем устройстве средствами браузера." },
      { title: "Без аккаунта", body: "Регистрация, вход или профиль не нужны для сжатия." },
      { title: "Без серверного хранения", body: "Выбранные изображения намеренно не отправляются на серверы secco.tech." },
      { title: "Загрузки под вашим контролем", body: "Вы выбираете, какие оптимизированные файлы скачивать и хранить." },
    ],
  },
  freeSection: {
    eyebrow: "Бесплатно и без ограничений",
    heading: "Бесплатно и без ограничений, пока инструмент доступен.",
    body: "Этот инструмент не требует регистрации, оплаты, подписки или кредитов. Сжимайте сколько угодно изображений, на сколько хватает браузера и устройства. Идея — оставаться бесплатным как можно дольше.",
    chips: ["Без аккаунта", "Без оплаты", "Без кредитов"],
    disclaimer: "Очень большие пакеты ограничены памятью вашего браузера, а не квотой аккаунта.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Открыть secco.tech",
    privacy: "Приватность",
    terms: "Условия",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Язык",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ru
  theme: { toggleLight: "Светлая тема", toggleDark: "Тёмная тема" },
};

// Urdu (RTL)
const ur: Dictionary = {
  ...en,
  meta: {
    homeTitle: "نجی امیج کمپریسر | secco.tech",
    homeDescription:
      "اپنے براؤزر میں مقامی طور پر تصاویر کمپریس کریں۔ کوئی اپلوڈ نہیں، اکاؤنٹ نہیں، ادائیگی نہیں، حد نہیں۔",
    privacyTitle: "رازداری کی پالیسی | نجی امیج کمپریسر",
    privacyDescription:
      "جانیں کہ نجی براؤزر بیسڈ امیج کمپریسر سرور اپلوڈ کے بغیر آپ کی فائلیں مقامی طور پر کیسے سنبھالتا ہے۔",
    termsTitle: "استعمال کی شرائط | نجی امیج کمپریسر",
    termsDescription: "مفت براؤزر بیسڈ امیج کمپریشن ٹول استعمال کرنے کی شرائط پڑھیں۔",
  },
  hero: {
    eyebrow: "صرف براؤزر امیج کمپریسر",
    heading: "اپنے براؤزر میں نجی طور پر تصاویر کمپریس کریں۔",
    subheading:
      "تصاویر چھوڑیں، معیار منتخب کریں، اور سرور اپلوڈ کیے بغیر انہیں ہلکا کریں۔",
    chips: {
      browserOnly: "صرف براؤزر",
      noUpload: "کوئی اپلوڈ نہیں",
      freeForever: "ہمیشہ مفت",
      noRegistration: "رجسٹریشن نہیں",
    },
    overview:
      "Squoosh سے متاثر براؤزر کوڈیکس سے چلنے والا یہ ٹول آپ کے ڈیوائس پر مقامی طور پر چلتا ہے۔ آپ کی فائلیں آپ کے پاس رہتی ہیں۔",
  },
  ads: { label: "اشتہار", placeholder: "اشتہاری جگہ" },
  compressor: {
    dropPrimary: "یہاں تصاویر چھوڑیں یا فائلیں منتخب کریں",
    dropSecondary: "JPEG، PNG، اور WebP معاون ہیں۔ کمپریشن آپ کے براؤزر میں مقامی ہوتا ہے۔",
    dropActive: "ان تصاویر کو شامل کرنے کے لیے چھوڑیں",
    chooseFiles: "فائلیں منتخب کریں",
    invalidType: "یہ فائل سپورٹڈ تصویر نہیں ہے۔ نظر انداز کی گئی۔",
    largeWarning: "بہت بڑی فائلیں آپ کے براؤزر کو سست کر سکتی ہیں۔ کمپریشن پھر بھی مقامی ہے۔",
    statusPending: "زیر التواء",
    statusCompressing: "کمپریس ہو رہی ہے",
    statusComplete: "مکمل",
    statusFailed: "ناکام",
    removeImage: (name: string) => `${name} ہٹائیں`,
    quality: "معیار",
    qualityValue: (value: number) => `100 میں سے ${value}`,
    outputFormat: "آؤٹ پٹ فارمیٹ",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "تجرباتی",
    compress: "کمپریس کریں",
    compressing: "کمپریس ہو رہا ہے…",
    clearAll: "سب صاف کریں",
    download: "ڈاؤن لوڈ",
    downloadAll: "سب ڈاؤن لوڈ کریں",
    fallbackPreview: "پیش نظارہ دستیاب نہیں",
    progress: (done: number, total: number) => `${total} میں سے ${done} تصاویر کمپریس ہوئیں۔`,
    originalSize: "اصل",
    compressedSize: "کمپریس شدہ",
    savings: (percent: number) => `${percent}٪ چھوٹا`,
    errorPrefix: "غلطی:",
    noImagesYet: "شروع کرنے کے لیے کچھ تصاویر شامل کریں۔",
  },
  privacySection: {
    eyebrow: "رازداری اور سلامتی",
    heading: "ڈیزائن سے نجی۔",
    body: "آپ کی تصاویر ہمارے سرور پر اپلوڈ نہیں ہوتیں۔ کمپریشن آپ کے براؤزر میں مقامی ہوتا ہے، اور حتمی ڈاؤن لوڈ آپ کے کنٹرول میں ہے۔",
    bullets: [
      "آپ کی تصاویر ہمارے سرور پر اپلوڈ نہیں ہوتیں۔",
      "کمپریشن آپ کے براؤزر میں مقامی چلتا ہے۔",
      "ٹیب ریفریش یا بند کرنے سے موجودہ انتخاب صاف ہو جاتا ہے۔",
      "رجسٹریشن کی ضرورت نہیں۔",
      "حتمی ڈاؤن لوڈ آپ کے کنٹرول میں ہے۔",
    ],
    cards: [
      { title: "مقامی پروسیسنگ", body: "براؤزر سائڈ امیج ٹولز کے ساتھ آپ کے ڈیوائس پر کمپریشن۔" },
      { title: "کوئی اکاؤنٹ نہیں", body: "تصاویر کمپریس کرنے کے لیے سائن اپ، لاگ ان یا پروفائل کی ضرورت نہیں۔" },
      { title: "سرور پر اسٹوریج نہیں", body: "منتخب تصاویر دانستہ طور پر secco.tech سرورز کو نہیں بھیجی جاتیں۔" },
      { title: "صارف کے ماتحت ڈاؤن لوڈ", body: "آپ منتخب کرتے ہیں کہ کون سی فائلیں ڈاؤن لوڈ اور محفوظ کرنی ہیں۔" },
    ],
  },
  freeSection: {
    eyebrow: "مفت اور لامحدود",
    heading: "جب تک دستیاب، مفت اور لامحدود۔",
    body: "یہ ٹول رجسٹریشن، ادائیگی، سبسکرپشن یا استعمال کے کریڈٹ نہیں مانگتا۔ آپ جتنی تصاویر آپ کا براؤزر اور ڈیوائس آرام سے سنبھال سکیں، کمپریس کر سکتے ہیں۔ ہدف یہ ہے کہ یہ زیادہ سے زیادہ مدت تک مفت رہے۔",
    chips: ["کوئی اکاؤنٹ نہیں", "کوئی ادائیگی نہیں", "کوئی کریڈٹ نہیں"],
    disclaimer: "بہت بڑے بیچز آپ کے براؤزر کی میموری سے محدود ہو سکتے ہیں، اکاؤنٹ کوٹہ سے نہیں۔",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech پر جائیں",
    privacy: "رازداری",
    terms: "شرائط",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "زبان",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ur
  theme: { toggleLight: "ہلکی تھیم پر سوئچ کریں", toggleDark: "گہری تھیم پر سوئچ کریں" },
};

// Indonesian
const id: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Pengompres Gambar Pribadi | secco.tech",
    homeDescription:
      "Kompres gambar secara lokal di peramban Anda. Tanpa unggah, tanpa akun, tanpa biaya, tanpa batas.",
    privacyTitle: "Kebijakan Privasi | Pengompres Gambar Pribadi",
    privacyDescription:
      "Pelajari bagaimana pengompres gambar berbasis peramban menangani file Anda secara lokal tanpa diunggah.",
    termsTitle: "Ketentuan Penggunaan | Pengompres Gambar Pribadi",
    termsDescription: "Baca ketentuan penggunaan alat kompresi gambar gratis berbasis peramban.",
  },
  hero: {
    eyebrow: "Pengompres gambar khusus peramban",
    heading: "Kompres gambar secara pribadi di peramban Anda.",
    subheading: "Jatuhkan gambar, pilih kualitas, dan ringankan tanpa mengunggahnya ke server.",
    chips: {
      browserOnly: "Hanya peramban",
      noUpload: "Tanpa unggah",
      freeForever: "Gratis selamanya",
      noRegistration: "Tanpa pendaftaran",
    },
    overview:
      "Ditenagai codec peramban bergaya Squoosh, alat ini menjalankan kompresi secara lokal di perangkat Anda. File Anda tetap pada Anda.",
  },
  ads: { label: "Iklan", placeholder: "Ruang iklan" },
  compressor: {
    dropPrimary: "Jatuhkan gambar di sini atau pilih file",
    dropSecondary: "JPEG, PNG, dan WebP didukung. Kompresi berjalan secara lokal di peramban Anda.",
    dropActive: "Lepaskan untuk menambahkan gambar ini",
    chooseFiles: "Pilih file",
    invalidType: "File itu bukan gambar yang didukung. Dilewati.",
    largeWarning: "File yang sangat besar dapat memperlambat peramban Anda. Kompresi tetap lokal.",
    statusPending: "Menunggu",
    statusCompressing: "Mengompres",
    statusComplete: "Selesai",
    statusFailed: "Gagal",
    removeImage: (name: string) => `Hapus ${name}`,
    quality: "Kualitas",
    qualityValue: (value: number) => `${value} dari 100`,
    outputFormat: "Format keluaran",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "eksperimental",
    compress: "Kompres",
    compressing: "Mengompres…",
    clearAll: "Bersihkan semua",
    download: "Unduh",
    downloadAll: "Unduh semua",
    fallbackPreview: "Pratinjau tidak tersedia",
    progress: (done: number, total: number) => `${done} dari ${total} gambar terkompres.`,
    originalSize: "Asli",
    compressedSize: "Terkompresi",
    savings: (percent: number) => `${percent}% lebih kecil`,
    errorPrefix: "Kesalahan:",
    noImagesYet: "Tambahkan beberapa gambar untuk memulai.",
  },
  privacySection: {
    eyebrow: "Privasi & keamanan",
    heading: "Pribadi sejak awal.",
    body: "Gambar Anda tidak diunggah ke server kami. Kompresi berjalan secara lokal di peramban, dan unduhan akhir Anda kendalikan.",
    bullets: [
      "Gambar Anda tidak diunggah ke server kami.",
      "Kompresi berjalan secara lokal di peramban.",
      "Menyegarkan atau menutup tab menghapus pilihan saat ini.",
      "Tidak diperlukan pendaftaran.",
      "Anda mengendalikan unduhan akhir.",
    ],
    cards: [
      { title: "Pemrosesan lokal", body: "Kompresi berjalan di perangkat Anda menggunakan perkakas gambar di sisi peramban." },
      { title: "Tanpa akun", body: "Tidak butuh daftar, login, atau profil untuk mengompres gambar." },
      { title: "Tanpa penyimpanan server", body: "Gambar yang dipilih tidak sengaja dikirim ke server secco.tech." },
      { title: "Unduhan yang Anda kendalikan", body: "Anda memilih file teroptimasi mana yang diunduh dan disimpan." },
    ],
  },
  freeSection: {
    eyebrow: "Gratis & tanpa batas",
    heading: "Gratis & tanpa batas selama tersedia.",
    body: "Alat ini tidak memerlukan pendaftaran, pembayaran, langganan, atau kredit penggunaan. Anda dapat mengompres sebanyak yang nyaman ditangani peramban dan perangkat Anda. Niatnya tetap gratis selama mungkin.",
    chips: ["Tanpa akun", "Tanpa pembayaran", "Tanpa kredit"],
    disclaimer: "Batch yang sangat besar dapat dibatasi oleh memori peramban, bukan kuota akun.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Kunjungi secco.tech",
    privacy: "Privasi",
    terms: "Ketentuan",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Bahasa",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for id
  theme: { toggleLight: "Beralih ke tema terang", toggleDark: "Beralih ke tema gelap" },
};

// German
const de: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Privater Bildkompressor | secco.tech",
    homeDescription:
      "Komprimiere Bilder lokal in deinem Browser. Kein Upload, kein Konto, keine Zahlung, keine Limits.",
    privacyTitle: "Datenschutzerklärung | Privater Bildkompressor",
    privacyDescription:
      "Erfahre, wie der private browserbasierte Bildkompressor deine Dateien lokal verarbeitet — ohne Upload.",
    termsTitle: "Nutzungsbedingungen | Privater Bildkompressor",
    termsDescription:
      "Lies die Bedingungen für die Nutzung des kostenlosen browserbasierten Bildkompressors.",
  },
  hero: {
    eyebrow: "Browser-only Bildkompressor",
    heading: "Komprimiere Bilder privat in deinem Browser.",
    subheading:
      "Bilder hineinziehen, Qualität wählen und ohne Server-Upload kleiner machen.",
    chips: {
      browserOnly: "Nur im Browser",
      noUpload: "Kein Upload",
      freeForever: "Für immer gratis",
      noRegistration: "Keine Anmeldung",
    },
    overview:
      "Angetrieben von Squoosh-inspirierten Browser-Codecs läuft die Kompression lokal auf deinem Gerät. Deine Dateien bleiben bei dir.",
  },
  ads: { label: "Werbung", placeholder: "Werbeplatz" },
  compressor: {
    dropPrimary: "Bilder hier ablegen oder Dateien wählen",
    dropSecondary:
      "JPEG, PNG und WebP werden unterstützt. Kompression läuft lokal in deinem Browser.",
    dropActive: "Loslassen, um diese Bilder hinzuzufügen",
    chooseFiles: "Dateien wählen",
    invalidType: "Diese Datei ist kein unterstütztes Bild. Übersprungen.",
    largeWarning: "Sehr große Dateien können deinen Browser verlangsamen. Die Kompression bleibt lokal.",
    statusPending: "Wartend",
    statusCompressing: "Komprimiere",
    statusComplete: "Fertig",
    statusFailed: "Fehlgeschlagen",
    removeImage: (name: string) => `${name} entfernen`,
    quality: "Qualität",
    qualityValue: (value: number) => `${value} von 100`,
    outputFormat: "Ausgabeformat",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "experimentell",
    compress: "Komprimieren",
    compressing: "Komprimiere…",
    clearAll: "Alle löschen",
    download: "Herunterladen",
    downloadAll: "Alle herunterladen",
    fallbackPreview: "Vorschau nicht verfügbar",
    progress: (done: number, total: number) => `${done} von ${total} Bildern komprimiert.`,
    originalSize: "Original",
    compressedSize: "Komprimiert",
    savings: (percent: number) => `${percent} % kleiner`,
    errorPrefix: "Fehler:",
    noImagesYet: "Füge ein paar Bilder hinzu, um zu starten.",
  },
  privacySection: {
    eyebrow: "Datenschutz & Sicherheit",
    heading: "Privat im Design.",
    body: "Deine Bilder werden nicht auf unseren Server geladen. Die Kompression läuft lokal in deinem Browser, und du steuerst die finalen Downloads.",
    bullets: [
      "Deine Bilder werden nicht auf unseren Server geladen.",
      "Die Kompression läuft lokal in deinem Browser.",
      "Tab neu laden oder schließen löscht die aktuelle Auswahl.",
      "Keine Registrierung erforderlich.",
      "Du steuerst die finalen Downloads.",
    ],
    cards: [
      { title: "Lokale Verarbeitung", body: "Kompression läuft auf deinem Gerät mit browserseitigen Bild-Tools." },
      { title: "Kein Konto", body: "Keine Anmeldung, kein Login, kein Profil zum Komprimieren." },
      { title: "Kein Server-Speicher", body: "Gewählte Bilder werden nicht absichtlich an secco.tech gesendet." },
      { title: "Du steuerst Downloads", body: "Du entscheidest, welche optimierten Dateien du herunterlädst." },
    ],
  },
  freeSection: {
    eyebrow: "Gratis & unbegrenzt",
    heading: "Gratis & unbegrenzt, solange verfügbar.",
    body: "Dieses Tool verlangt keine Registrierung, Zahlung, Abos oder Nutzungs-Credits. Komprimiere so viele Bilder, wie Browser und Gerät komfortabel verarbeiten. Es soll so lange wie möglich kostenlos bleiben.",
    chips: ["Kein Konto", "Keine Zahlung", "Keine Credits"],
    disclaimer: "Sehr große Stapel können durch deinen Browser-Speicher begrenzt sein, nicht durch eine Konto-Quote.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech besuchen",
    privacy: "Datenschutz",
    terms: "Bedingungen",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Sprache",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for de
  theme: { toggleLight: "Zum hellen Theme wechseln", toggleDark: "Zum dunklen Theme wechseln" },
};

// Japanese
const ja: Dictionary = {
  ...en,
  meta: {
    homeTitle: "プライベート画像圧縮ツール | secco.tech",
    homeDescription:
      "ブラウザ内でローカルに画像を圧縮します。アップロード不要、アカウント不要、料金不要、制限なし。",
    privacyTitle: "プライバシーポリシー | プライベート画像圧縮ツール",
    privacyDescription:
      "ブラウザベースの画像圧縮ツールがサーバーへアップロードせずにファイルをどう扱うかをご紹介します。",
    termsTitle: "利用規約 | プライベート画像圧縮ツール",
    termsDescription: "無料のブラウザベース画像圧縮ツールの利用規約をお読みください。",
  },
  hero: {
    eyebrow: "ブラウザ専用の画像圧縮ツール",
    heading: "ブラウザ内でプライベートに画像を圧縮。",
    subheading: "画像をドロップし、品質を選び、サーバーにアップロードせず軽くします。",
    chips: {
      browserOnly: "ブラウザだけ",
      noUpload: "アップロードなし",
      freeForever: "ずっと無料",
      noRegistration: "登録不要",
    },
    overview:
      "Squoosh 風のブラウザコーデックで動作し、デバイス上でローカルに圧縮します。ファイルは手元に残ります。",
  },
  ads: { label: "広告", placeholder: "広告スペース" },
  compressor: {
    dropPrimary: "ここに画像をドロップするかファイルを選択",
    dropSecondary: "JPEG、PNG、WebP に対応。圧縮はブラウザ内でローカルに行われます。",
    dropActive: "ドロップしてこれらの画像を追加",
    chooseFiles: "ファイルを選択",
    invalidType: "サポートされていない画像です。スキップしました。",
    largeWarning: "非常に大きなファイルはブラウザを遅くする可能性があります。圧縮はローカルのままです。",
    statusPending: "待機中",
    statusCompressing: "圧縮中",
    statusComplete: "完了",
    statusFailed: "失敗",
    removeImage: (name: string) => `${name} を削除`,
    quality: "品質",
    qualityValue: (value: number) => `100 中 ${value}`,
    outputFormat: "出力フォーマット",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "実験的",
    compress: "圧縮する",
    compressing: "圧縮中…",
    clearAll: "すべてクリア",
    download: "ダウンロード",
    downloadAll: "すべてダウンロード",
    fallbackPreview: "プレビューを表示できません",
    progress: (done: number, total: number) => `${total} 枚中 ${done} 枚を圧縮しました。`,
    originalSize: "オリジナル",
    compressedSize: "圧縮後",
    savings: (percent: number) => `${percent}% 小さく`,
    errorPrefix: "エラー:",
    noImagesYet: "画像を追加して始めましょう。",
  },
  privacySection: {
    eyebrow: "プライバシーとセキュリティ",
    heading: "設計からプライベート。",
    body: "画像は当社サーバーにアップロードされません。圧縮はブラウザ内でローカルに行われ、最終的なダウンロードはあなたが管理します。",
    bullets: [
      "画像は当社サーバーにアップロードされません。",
      "圧縮はブラウザ内でローカルに行われます。",
      "タブの再読み込み・閉じると現在の選択はクリアされます。",
      "登録は不要です。",
      "最終的なダウンロードはあなたが管理します。",
    ],
    cards: [
      { title: "ローカル処理", body: "ブラウザ側の画像ツールを使い、あなたのデバイスで圧縮します。" },
      { title: "アカウント不要", body: "サインアップやログインなしで圧縮できます。" },
      { title: "サーバーに保存しない", body: "選択した画像は secco.tech のサーバーへ意図的に送られません。" },
      { title: "ユーザー主導のダウンロード", body: "保存する最適化済みファイルはあなたが選びます。" },
    ],
  },
  freeSection: {
    eyebrow: "無料 & 無制限",
    heading: "提供中は無料 & 無制限。",
    body: "このツールは登録・支払い・サブスクリプション・クレジットを必要としません。ブラウザとデバイスが快適に扱える限り、好きなだけ圧縮できます。可能な限り無料で提供し続けることを目指します。",
    chips: ["アカウント不要", "支払い不要", "クレジット不要"],
    disclaimer: "非常に大きなバッチは、アカウントの制限ではなくブラウザのメモリで制限される場合があります。",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech を開く",
    privacy: "プライバシー",
    terms: "利用規約",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "言語",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ja
  theme: { toggleLight: "ライトテーマに切り替え", toggleDark: "ダークテーマに切り替え" },
};

// Swahili
const sw: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Mbano wa Picha wa Faragha | secco.tech",
    homeDescription:
      "Bana picha kienyeji katika kivinjari chako. Bila kupakia, bila akaunti, bila malipo, bila vikomo.",
    privacyTitle: "Sera ya Faragha | Mbano wa Picha wa Faragha",
    privacyDescription:
      "Jifunze jinsi mbano wa picha wa faragha unaotumika kivinjarini unavyoshughulikia faili zako kienyeji bila kupakia kwenye seva.",
    termsTitle: "Masharti ya Matumizi | Mbano wa Picha wa Faragha",
    termsDescription: "Soma masharti ya kutumia chombo cha bure cha kubana picha kinachofanya kazi kivinjarini.",
  },
  hero: {
    eyebrow: "Mbano wa picha wa kivinjari pekee",
    heading: "Bana picha kwa faragha kivinjarini mwako.",
    subheading:
      "Dondosha picha zako, chagua ubora, na zifanye nyepesi bila kuzipakia kwenye seva.",
    chips: {
      browserOnly: "Kivinjari pekee",
      noUpload: "Bila kupakia",
      freeForever: "Bure milele",
      noRegistration: "Bila usajili",
    },
    overview:
      "Inaendeshwa na vinasaba vya kivinjari vilivyochochewa na Squoosh; mbano hufanyika kienyeji kwenye kifaa chako. Faili zako zinabaki kwako.",
  },
  ads: { label: "Tangazo", placeholder: "Nafasi ya tangazo" },
  compressor: {
    dropPrimary: "Dondosha picha hapa au chagua faili",
    dropSecondary: "JPEG, PNG, na WebP zinatumika. Mbano hutokea kienyeji kivinjarini mwako.",
    dropActive: "Achia ili kuongeza picha hizi",
    chooseFiles: "Chagua faili",
    invalidType: "Faili hii si picha inayotumika. Imerukwa.",
    largeWarning: "Faili kubwa sana zinaweza kupunguza kasi ya kivinjari. Mbano bado ni wa kienyeji.",
    statusPending: "Inasubiri",
    statusCompressing: "Inabana",
    statusComplete: "Imekamilika",
    statusFailed: "Imeshindwa",
    removeImage: (name: string) => `Ondoa ${name}`,
    quality: "Ubora",
    qualityValue: (value: number) => `${value} kati ya 100`,
    outputFormat: "Muundo wa matokeo",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "majaribio",
    compress: "Bana",
    compressing: "Inabana…",
    clearAll: "Futa zote",
    download: "Pakua",
    downloadAll: "Pakua zote",
    fallbackPreview: "Hakiki haipatikani",
    progress: (done: number, total: number) => `Picha ${done} kati ya ${total} zimebanwa.`,
    originalSize: "Asilia",
    compressedSize: "Iliyobanwa",
    savings: (percent: number) => `Ndogo kwa ${percent}%`,
    errorPrefix: "Hitilafu:",
    noImagesYet: "Ongeza baadhi ya picha ili kuanza.",
  },
  privacySection: {
    eyebrow: "Faragha na usalama",
    heading: "Faragha kwa muundo.",
    body: "Picha zako hazipakiwi kwenye seva yetu. Mbano hufanyika kienyeji kivinjarini mwako, na unadhibiti upakuaji wa mwisho.",
    bullets: [
      "Picha zako hazipakiwi kwenye seva yetu.",
      "Mbano hufanyika kienyeji kivinjarini mwako.",
      "Kuhuisha au kufunga kichupo huondoa uteuzi wa sasa.",
      "Hakuna usajili unaohitajika.",
      "Wewe unadhibiti upakuaji wa mwisho.",
    ],
    cards: [
      { title: "Uchakataji wa kienyeji", body: "Mbano hufanyika kwenye kifaa chako kwa zana za picha za kivinjari." },
      { title: "Hakuna akaunti", body: "Hakuna usajili, kuingia au wasifu unaohitajika ili kubana." },
      { title: "Hakuna hifadhi ya seva", body: "Picha zilizochaguliwa hazitumwi kwa makusudi kwa seva za secco.tech." },
      { title: "Upakuaji unaodhibitiwa", body: "Unachagua faili zilizoboreshwa za kupakua na kuhifadhi." },
    ],
  },
  freeSection: {
    eyebrow: "Bure & bila vikomo",
    heading: "Bure na bila vikomo wakati inapatikana.",
    body: "Chombo hiki hakihitaji usajili, malipo, usajili wa kawaida au kreditiki za matumizi. Unaweza kubana picha nyingi ambazo kivinjari na kifaa chako vinaweza kushughulikia kwa raha. Lengo ni kuendelea kuwa bure muda mrefu uwezekanavyo.",
    chips: ["Hakuna akaunti", "Hakuna malipo", "Hakuna kreditiki"],
    disclaimer: "Vifurushi vikubwa sana vinaweza kuwekewa vikomo na kumbukumbu ya kivinjari chako, si mgawo wa akaunti.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Tembelea secco.tech",
    privacy: "Faragha",
    terms: "Masharti",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Lugha",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for sw
  theme: { toggleLight: "Badilisha mandhari nyepesi", toggleDark: "Badilisha mandhari nyeusi" },
};

// Turkish
const tr: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Özel Görsel Sıkıştırıcı | secco.tech",
    homeDescription:
      "Görselleri tarayıcınızda yerel olarak sıkıştırın. Yükleme yok, hesap yok, ödeme yok, sınır yok.",
    privacyTitle: "Gizlilik Politikası | Özel Görsel Sıkıştırıcı",
    privacyDescription:
      "Tarayıcı tabanlı özel sıkıştırıcının dosyalarınızı sunucuya yüklemeden nasıl yerel olarak işlediğini öğrenin.",
    termsTitle: "Kullanım Şartları | Özel Görsel Sıkıştırıcı",
    termsDescription: "Ücretsiz tarayıcı tabanlı görsel sıkıştırma aracının kullanım şartlarını okuyun.",
  },
  hero: {
    eyebrow: "Yalnızca tarayıcı görsel sıkıştırıcı",
    heading: "Görselleri tarayıcınızda gizlice sıkıştırın.",
    subheading:
      "Görsellerinizi bırakın, kaliteyi seçin ve sunucuya yüklemeden hafifletin.",
    chips: {
      browserOnly: "Yalnızca tarayıcı",
      noUpload: "Yükleme yok",
      freeForever: "Sonsuza dek ücretsiz",
      noRegistration: "Kayıt yok",
    },
    overview:
      "Squoosh esinli tarayıcı kodekleriyle çalışır; sıkıştırma cihazınızda yerel olarak yapılır. Dosyalarınız sizde kalır.",
  },
  ads: { label: "Reklam", placeholder: "Reklam alanı" },
  compressor: {
    dropPrimary: "Görselleri buraya bırakın veya dosya seçin",
    dropSecondary: "JPEG, PNG ve WebP desteklenir. Sıkıştırma tarayıcınızda yerel olarak gerçekleşir.",
    dropActive: "Bu görselleri eklemek için bırakın",
    chooseFiles: "Dosya seç",
    invalidType: "Bu dosya desteklenen bir görsel değil. Atlandı.",
    largeWarning: "Çok büyük dosyalar tarayıcınızı yavaşlatabilir. Sıkıştırma yine de yerel kalır.",
    statusPending: "Bekliyor",
    statusCompressing: "Sıkıştırılıyor",
    statusComplete: "Tamamlandı",
    statusFailed: "Başarısız",
    removeImage: (name: string) => `${name} kaldır`,
    quality: "Kalite",
    qualityValue: (value: number) => `100 üzerinden ${value}`,
    outputFormat: "Çıktı formatı",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "deneysel",
    compress: "Sıkıştır",
    compressing: "Sıkıştırılıyor…",
    clearAll: "Tümünü temizle",
    download: "İndir",
    downloadAll: "Tümünü indir",
    fallbackPreview: "Önizleme yok",
    progress: (done: number, total: number) => `${total} görselden ${done} tanesi sıkıştırıldı.`,
    originalSize: "Orijinal",
    compressedSize: "Sıkıştırılmış",
    savings: (percent: number) => `%${percent} daha küçük`,
    errorPrefix: "Hata:",
    noImagesYet: "Başlamak için birkaç görsel ekleyin.",
  },
  privacySection: {
    eyebrow: "Gizlilik ve güvenlik",
    heading: "Tasarımdan gelen gizlilik.",
    body: "Görseller sunucumuza yüklenmez. Sıkıştırma tarayıcınızda yerel olarak çalışır ve son indirme sizin kontrolünüzdedir.",
    bullets: [
      "Görseller sunucumuza yüklenmez.",
      "Sıkıştırma tarayıcınızda yerel çalışır.",
      "Sekmeyi yenilemek veya kapatmak mevcut seçimi temizler.",
      "Kayıt gerekmez.",
      "Son indirme sizin kontrolünüzde.",
    ],
    cards: [
      { title: "Yerel işleme", body: "Sıkıştırma, tarayıcı yan görsel araçlarıyla cihazınızda yapılır." },
      { title: "Hesap yok", body: "Sıkıştırmak için kayıt, giriş veya profil gerekmez." },
      { title: "Sunucu depolaması yok", body: "Seçilen görseller kasıtlı olarak secco.tech sunucularına gönderilmez." },
      { title: "Kullanıcı kontrollü indirme", body: "Hangi optimize edilmiş dosyaları indireceğinize ve tutacağınıza siz karar verirsiniz." },
    ],
  },
  freeSection: {
    eyebrow: "Ücretsiz ve sınırsız",
    heading: "Sunulduğu sürece ücretsiz ve sınırsız.",
    body: "Bu araç kayıt, ödeme, abonelik veya kullanım kredisi istemez. Tarayıcı ve cihazınızın rahatça işleyebildiği kadar görsel sıkıştırabilirsiniz. Olabildiğince uzun süre ücretsiz kalması hedeflenir.",
    chips: ["Hesap yok", "Ödeme yok", "Kredi yok"],
    disclaimer: "Çok büyük yığınlar, hesap kotası değil tarayıcı belleğiyle sınırlanabilir.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "secco.tech'i ziyaret et",
    privacy: "Gizlilik",
    terms: "Şartlar",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Dil",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for tr
  theme: { toggleLight: "Açık temaya geç", toggleDark: "Koyu temaya geç" },
};

// Vietnamese
const vi: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Trình nén ảnh riêng tư | secco.tech",
    homeDescription:
      "Nén ảnh ngay trong trình duyệt của bạn. Không tải lên, không tài khoản, không thanh toán, không giới hạn.",
    privacyTitle: "Chính sách bảo mật | Trình nén ảnh riêng tư",
    privacyDescription:
      "Tìm hiểu cách trình nén ảnh riêng tư xử lý tệp tại chỗ trong trình duyệt mà không cần tải lên máy chủ.",
    termsTitle: "Điều khoản sử dụng | Trình nén ảnh riêng tư",
    termsDescription: "Đọc các điều khoản khi sử dụng công cụ nén ảnh miễn phí chạy trong trình duyệt.",
  },
  hero: {
    eyebrow: "Trình nén ảnh chỉ trong trình duyệt",
    heading: "Nén ảnh riêng tư ngay trong trình duyệt.",
    subheading: "Thả ảnh, chọn chất lượng và làm chúng nhẹ hơn mà không cần tải lên máy chủ.",
    chips: {
      browserOnly: "Chỉ trình duyệt",
      noUpload: "Không tải lên",
      freeForever: "Miễn phí mãi",
      noRegistration: "Không cần đăng ký",
    },
    overview:
      "Dùng các codec trình duyệt theo phong cách Squoosh, công cụ chạy nén tại chỗ trên thiết bị của bạn. Tệp ở lại với bạn.",
  },
  ads: { label: "Quảng cáo", placeholder: "Khu vực quảng cáo" },
  compressor: {
    dropPrimary: "Thả ảnh vào đây hoặc chọn tệp",
    dropSecondary: "Hỗ trợ JPEG, PNG và WebP. Việc nén diễn ra tại chỗ trong trình duyệt.",
    dropActive: "Thả để thêm các ảnh này",
    chooseFiles: "Chọn tệp",
    invalidType: "Tệp này không phải ảnh được hỗ trợ. Đã bỏ qua.",
    largeWarning: "Tệp rất lớn có thể làm chậm trình duyệt. Việc nén vẫn diễn ra tại chỗ.",
    statusPending: "Đang chờ",
    statusCompressing: "Đang nén",
    statusComplete: "Xong",
    statusFailed: "Thất bại",
    removeImage: (name: string) => `Xoá ${name}`,
    quality: "Chất lượng",
    qualityValue: (value: number) => `${value} trên 100`,
    outputFormat: "Định dạng đầu ra",
    formats: { jpeg: "JPEG", png: "PNG", webp: "WebP", avif: "AVIF" },
    avifBadge: "thử nghiệm",
    compress: "Nén",
    compressing: "Đang nén…",
    clearAll: "Xoá tất cả",
    download: "Tải xuống",
    downloadAll: "Tải xuống tất cả",
    fallbackPreview: "Không xem trước được",
    progress: (done: number, total: number) => `Đã nén ${done} trên ${total} ảnh.`,
    originalSize: "Gốc",
    compressedSize: "Đã nén",
    savings: (percent: number) => `Nhỏ hơn ${percent}%`,
    errorPrefix: "Lỗi:",
    noImagesYet: "Thêm vài ảnh để bắt đầu.",
  },
  privacySection: {
    eyebrow: "Bảo mật & riêng tư",
    heading: "Riêng tư từ thiết kế.",
    body: "Ảnh của bạn không được tải lên máy chủ của chúng tôi. Việc nén chạy tại chỗ trong trình duyệt, và bạn kiểm soát các bản tải xuống cuối.",
    bullets: [
      "Ảnh của bạn không được tải lên máy chủ của chúng tôi.",
      "Việc nén chạy tại chỗ trong trình duyệt.",
      "Tải lại hoặc đóng tab sẽ xoá lựa chọn hiện tại.",
      "Không cần đăng ký.",
      "Bạn kiểm soát bản tải xuống cuối.",
    ],
    cards: [
      { title: "Xử lý tại chỗ", body: "Việc nén chạy trên thiết bị của bạn bằng công cụ ảnh phía trình duyệt." },
      { title: "Không tài khoản", body: "Không cần đăng ký, đăng nhập hay hồ sơ để nén ảnh." },
      { title: "Không lưu trữ máy chủ", body: "Ảnh đã chọn không được cố ý gửi đến máy chủ secco.tech." },
      { title: "Bạn kiểm soát tải xuống", body: "Bạn chọn tệp tối ưu nào để tải xuống và giữ lại." },
    ],
  },
  freeSection: {
    eyebrow: "Miễn phí & không giới hạn",
    heading: "Miễn phí & không giới hạn trong khi còn hoạt động.",
    body: "Công cụ này không yêu cầu đăng ký, thanh toán, gói thuê bao hay tín dụng sử dụng. Bạn có thể nén bao nhiêu ảnh trình duyệt và thiết bị xử lý thoải mái. Mục tiêu là duy trì miễn phí càng lâu càng tốt.",
    chips: ["Không tài khoản", "Không thanh toán", "Không tín dụng"],
    disclaimer: "Lô rất lớn có thể bị giới hạn bởi bộ nhớ trình duyệt, không phải hạn mức tài khoản.",
  },
  footer: {
    brand: "@secco.tech",
    siteLinkLabel: "Truy cập secco.tech",
    privacy: "Bảo mật",
    terms: "Điều khoản",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Ngôn ngữ",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for vi
  theme: { toggleLight: "Chuyển sang giao diện sáng", toggleDark: "Chuyển sang giao diện tối" },
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  zh,
  hi,
  es,
  fr,
  ar,
  bn,
  pt,
  ru,
  ur,
  id,
  de,
  ja,
  sw,
  tr,
  vi,
};
