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
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Compress images locally in your browser. No upload, no account, no payment, no limits.",
    privacyTitle: "Privacy Policy | Compress",
    privacyDescription:
      "Learn how the private browser-based image compressor handles files locally without server uploads.",
    termsTitle: "Terms of Use | Compress",
    termsDescription:
      "Read the terms for using the free browser-based image compression tool.",
    howItWorksTitle: "How it works | Compress",
    howItWorksDescription:
      "Learn how Compress runs entirely in your browser — no upload, no server, just open-source codecs in a Web Worker.",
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
    howItWorks: "How it works",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Language",
  },
  legal: EN_LEGAL,
  howItWorks: {
    eyebrow: "How it works",
    heading: "How it works",
    intro:
      "Compress runs entirely in your browser. There's no upload, no server, and no account. Your images stay on your device.",
    simpleTitle: "The simple version",
    simpleBody: [
      "When you drop an image into Compress, your browser opens it directly. It never travels across the internet, and nothing is sent to our servers.",
      "We then re-save the image using a tighter recipe — the kind of careful repacking that makes a file much smaller without making it look obviously worse. You pick the quality and the output format, and your browser does the rest. When it's done, you download the smaller file straight from your own device.",
    ],
    technicalTitle: "Under the hood",
    technicalIntro:
      "Compression runs on a set of open-source codecs ported from the Squoosh project to WebAssembly. They ship in the jSquash family of packages:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Wraps MozJPEG, Mozilla's tuned JPEG encoder. Lossy. The quality slider maps directly to MozJPEG's 1–100 scale; 75 is a good default for photographs.",
      },
      {
        name: "@jsquash/png",
        description:
          "Wraps oxipng, a Rust-based lossless optimizer. PNG output is rewritten with the smallest matching deflate stream. The quality slider does not apply here — PNG is always lossless.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Wraps Google's libwebp encoder. Lossy. Produces files around 25% smaller than equivalent-quality JPEG for most photos.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Wraps libavif from the Alliance for Open Media. AV1 still encoder, producing the smallest files of the four formats. Slowest to encode — marked 'experimental' in the UI for that reason.",
      },
    ],
    technicalAfter: [
      "Each codec is a WebAssembly module — compiled code running at near-native speed inside your browser. We load all four inside a dedicated Web Worker, so the encoding work happens off the main thread. That's why the page stays responsive when you compress a batch of large photos.",
      "Nothing leaves the worker except the compressed bytes, which are wrapped into a Blob and offered to you as a download. No network request carries your image data at any point in this flow.",
    ],
    openSourceTitle: "Open source",
    openSourceBody:
      "Compress is open source. The worker, the codec adapter, the dictionary of 16 languages, and the privacy-first UI all live in one repository:",
    viewOnGitHub: "View on GitHub",
  },
  theme: {
    toggleLight: "Switch to light theme",
    toggleDark: "Switch to dark theme",
  },
};

// Mandarin Chinese (Simplified)
const zh: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription: "在浏览器中本地压缩图片。不上传、无账户、不收费、无限制。",
    privacyTitle: "隐私政策 | Compress",
    privacyDescription: "了解这款私密浏览器图片压缩器如何在本地处理文件,无需上传到服务器。",
    termsTitle: "使用条款 | Compress",
    termsDescription: "阅读这款免费浏览器图片压缩工具的使用条款。",
    howItWorksTitle: "工作原理 | Compress",
    howItWorksDescription:
      "了解 Compress 如何完全在你的浏览器中运行——无上传、无服务器,仅使用 Web Worker 中的开源编解码器。",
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
    howItWorks: "工作原理",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "语言",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for zh
  howItWorks: {
    eyebrow: "工作原理",
    heading: "工作原理",
    intro:
      "Compress 完全在你的浏览器中运行。无需上传,无需服务器,无需账户。你的图片始终保留在你的设备上。",
    simpleTitle: "通俗解释",
    simpleBody: [
      "当你把图片拖入 Compress 时,你的浏览器会直接打开它。图片不会经过互联网,也不会发送到我们的任何服务器。",
      "我们随后会用更紧凑的方式重新保存图片——这种细致的重新打包能让文件大幅缩小,而看上去几乎没有区别。你选择质量和输出格式,其余交给你的浏览器。完成后,你可以直接从自己的设备上下载这个更小的文件。",
    ],
    technicalTitle: "技术细节",
    technicalIntro:
      "压缩过程依赖一组从 Squoosh 项目移植到 WebAssembly 的开源编解码器,它们以 jSquash 系列包的形式提供:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "封装了 Mozilla 调优后的 JPEG 编码器 MozJPEG。有损压缩。质量滑块直接对应 MozJPEG 的 1–100 范围;75 是照片的常用默认值。",
      },
      {
        name: "@jsquash/png",
        description:
          "封装了基于 Rust 的无损优化器 oxipng。PNG 输出会用最小化的 deflate 数据流重写。质量滑块对 PNG 无效——PNG 始终是无损的。",
      },
      {
        name: "@jsquash/webp",
        description:
          "封装了 Google 的 libwebp 编码器。有损压缩。对大多数照片,生成的文件比同等质量的 JPEG 小约 25%。",
      },
      {
        name: "@jsquash/avif",
        description:
          "封装了开放媒体联盟(AOMedia)的 libavif。AV1 静态图像编码器,在四种格式中产生的文件最小。编码最慢——因此在界面中标记为「实验性」。",
      },
    ],
    technicalAfter: [
      "每个编解码器都是一个 WebAssembly 模块——以接近原生速度在浏览器中运行的编译代码。我们把这四个模块都装载在一个专用的 Web Worker 中,因此编码工作不会占用主线程。这就是为什么在批量压缩大量照片时页面仍然流畅的原因。",
      "除了压缩后的字节,Worker 不会向外发送任何东西;这些字节会被包装为 Blob,以下载文件的形式提供给你。在整个流程中,不会有任何网络请求携带你的图片数据。",
    ],
    openSourceTitle: "开源",
    openSourceBody:
      "Compress 是开源的。Worker、编解码器适配层、16 种语言的字典以及以隐私为先的界面,全部位于同一个仓库:",
    viewOnGitHub: "在 GitHub 上查看",
  },
  theme: { toggleLight: "切换到浅色主题", toggleDark: "切换到深色主题" },
};

// Hindi
const hi: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "अपने ब्राउज़र में लोकल इमेज कंप्रेस करें। न अपलोड, न खाता, न भुगतान, न सीमा।",
    privacyTitle: "गोपनीयता नीति | Compress",
    privacyDescription:
      "जानें कि यह निजी ब्राउज़र-आधारित इमेज कंप्रेसर बिना सर्वर अपलोड के फ़ाइलें कैसे संभालता है।",
    termsTitle: "उपयोग की शर्तें | Compress",
    termsDescription: "मुफ़्त ब्राउज़र-आधारित इमेज कंप्रेशन टूल की शर्तें पढ़ें।",
    howItWorksTitle: "यह कैसे काम करता है | Compress",
    howItWorksDescription:
      "जानें कि Compress आपके ब्राउज़र में पूरी तरह से कैसे चलता है — कोई अपलोड नहीं, कोई सर्वर नहीं, बस Web Worker में ओपन-सोर्स कोडेक्स।",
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
    howItWorks: "यह कैसे काम करता है",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "भाषा",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for hi
  howItWorks: {
    eyebrow: "यह कैसे काम करता है",
    heading: "यह कैसे काम करता है",
    intro:
      "Compress पूरी तरह से आपके ब्राउज़र में चलता है। कोई अपलोड नहीं, कोई सर्वर नहीं, और कोई खाता नहीं। आपकी इमेज आपके डिवाइस पर ही रहती हैं।",
    simpleTitle: "सरल भाषा में",
    simpleBody: [
      "जब आप Compress में एक इमेज छोड़ते हैं, तो आपका ब्राउज़र उसे सीधे खोलता है। वह कभी इंटरनेट पर नहीं जाती, और हमारे सर्वर पर कुछ भी नहीं भेजा जाता।",
      "इसके बाद हम इमेज को और कसी हुई विधि से दोबारा सहेजते हैं — एक सावधान री-पैकिंग जो फ़ाइल को बहुत छोटा कर देती है, और देखने में बहुत फ़र्क नहीं पड़ता। आप गुणवत्ता और आउटपुट फ़ॉर्मेट चुनते हैं, बाक़ी काम ब्राउज़र करता है। पूरा होने पर आप छोटी फ़ाइल को अपने डिवाइस से सीधे डाउनलोड कर लेते हैं।",
    ],
    technicalTitle: "अंदर क्या होता है",
    technicalIntro:
      "कंप्रेशन कुछ ओपन-सोर्स कोडेक्स पर चलता है, जो Squoosh प्रोजेक्ट से WebAssembly पर पोर्ट किए गए हैं। ये jSquash पैकेज परिवार के रूप में उपलब्ध हैं:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Mozilla के ट्यून किए गए JPEG एनकोडर MozJPEG को रैप करता है। हानि-सहित (lossy)। क्वालिटी स्लाइडर सीधे MozJPEG के 1–100 स्केल से मेल खाता है; 75 तस्वीरों के लिए अच्छा डिफ़ॉल्ट है।",
      },
      {
        name: "@jsquash/png",
        description:
          "Rust-आधारित लॉसलेस ऑप्टिमाइज़र oxipng को रैप करता है। PNG आउटपुट को सबसे छोटे संगत deflate स्ट्रीम के साथ दोबारा लिखा जाता है। यहाँ क्वालिटी स्लाइडर लागू नहीं होता — PNG हमेशा लॉसलेस होता है।",
      },
      {
        name: "@jsquash/webp",
        description:
          "Google के libwebp एनकोडर को रैप करता है। हानि-सहित। अधिकांश तस्वीरों के लिए, समान गुणवत्ता वाले JPEG से लगभग 25% छोटी फ़ाइलें बनाता है।",
      },
      {
        name: "@jsquash/avif",
        description:
          "Alliance for Open Media के libavif को रैप करता है। AV1 स्टिल एनकोडर, चारों फ़ॉर्मेट में सबसे छोटी फ़ाइलें बनाता है। एनकोडिंग में सबसे धीमा — इसी वजह से UI में “प्रायोगिक” लेबल लगा है।",
      },
    ],
    technicalAfter: [
      "प्रत्येक कोडेक एक WebAssembly मॉड्यूल है — आपके ब्राउज़र के अंदर लगभग नेटिव गति से चलने वाला कंपाइल्ड कोड। हम चारों को एक डेडिकेटेड Web Worker में लोड करते हैं, ताकि एनकोडिंग का काम मुख्य थ्रेड से बाहर हो। इसी वजह से बड़े फ़ोटो के बैच को कंप्रेस करते समय भी पेज प्रतिक्रियाशील बना रहता है।",
      "Worker से कंप्रेस्ड बाइट्स के अलावा कुछ नहीं निकलता; वे एक Blob में लपेटे जाते हैं और आपको डाउनलोड के रूप में पेश किए जाते हैं। इस प्रवाह में किसी भी समय कोई नेटवर्क अनुरोध आपकी इमेज डेटा नहीं ले जाता।",
    ],
    openSourceTitle: "ओपन सोर्स",
    openSourceBody:
      "Compress ओपन सोर्स है। Worker, कोडेक एडाप्टर, 16 भाषाओं की डिक्शनरी और गोपनीयता-प्रथम UI — सब कुछ एक ही रिपॉज़िटरी में है:",
    viewOnGitHub: "GitHub पर देखें",
  },
  theme: { toggleLight: "लाइट थीम पर स्विच करें", toggleDark: "डार्क थीम पर स्विच करें" },
};

// Spanish
const es: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Comprime imágenes localmente en tu navegador. Sin subida, sin cuenta, sin pago, sin límites.",
    privacyTitle: "Política de privacidad | Compress",
    privacyDescription:
      "Conoce cómo el compresor privado basado en el navegador maneja los archivos localmente, sin subirlos a un servidor.",
    termsTitle: "Términos de uso | Compress",
    termsDescription:
      "Lee los términos para usar la herramienta gratuita de compresión de imágenes basada en el navegador.",
    howItWorksTitle: "Cómo funciona | Compress",
    howItWorksDescription:
      "Descubre cómo Compress se ejecuta enteramente en tu navegador: sin subida, sin servidor, solo códecs de código abierto en un Web Worker.",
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
    howItWorks: "Cómo funciona",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Idioma",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for es
  howItWorks: {
    eyebrow: "Cómo funciona",
    heading: "Cómo funciona",
    intro:
      "Compress se ejecuta enteramente en tu navegador. Sin subida, sin servidor y sin cuenta. Tus imágenes se quedan en tu dispositivo.",
    simpleTitle: "La versión sencilla",
    simpleBody: [
      "Cuando sueltas una imagen en Compress, tu navegador la abre directamente. Nunca viaja por internet ni se envía a nuestros servidores.",
      "Después volvemos a guardar la imagen con una receta más ajustada — un reempaquetado cuidadoso que hace el archivo mucho más pequeño sin que se note la diferencia. Tú eliges la calidad y el formato de salida, y el navegador hace el resto. Cuando termina, descargas el archivo más pequeño directamente desde tu propio dispositivo.",
    ],
    technicalTitle: "Bajo el capó",
    technicalIntro:
      "La compresión se apoya en un conjunto de códecs de código abierto portados desde el proyecto Squoosh a WebAssembly. Se distribuyen como la familia de paquetes jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Envuelve MozJPEG, el codificador JPEG afinado por Mozilla. Con pérdida. El control de calidad se asigna directamente a la escala 1–100 de MozJPEG; 75 es un buen valor por defecto para fotografías.",
      },
      {
        name: "@jsquash/png",
        description:
          "Envuelve oxipng, un optimizador sin pérdida escrito en Rust. La salida PNG se reescribe con el flujo deflate más pequeño compatible. El control de calidad no aplica aquí — PNG siempre es sin pérdida.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Envuelve el codificador libwebp de Google. Con pérdida. Produce archivos alrededor de un 25 % más pequeños que un JPEG de calidad equivalente para la mayoría de las fotos.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Envuelve libavif, de la Alliance for Open Media. Codificador AV1 de imagen fija, produce los archivos más pequeños de los cuatro formatos. Es el más lento codificando — por eso aparece marcado como «experimental» en la interfaz.",
      },
    ],
    technicalAfter: [
      "Cada códec es un módulo WebAssembly — código compilado que se ejecuta a velocidad casi nativa dentro de tu navegador. Cargamos los cuatro dentro de un Web Worker dedicado, así el trabajo de codificación ocurre fuera del hilo principal. Por eso la página sigue ágil cuando comprimes un lote de fotos grandes.",
      "Del worker no sale nada salvo los bytes comprimidos, que se envuelven en un Blob y se te ofrecen como descarga. En ningún momento de este flujo hay una petición de red que lleve tus imágenes.",
    ],
    openSourceTitle: "Código abierto",
    openSourceBody:
      "Compress es código abierto. El worker, el adaptador de códecs, el diccionario de 16 idiomas y la interfaz centrada en la privacidad están todos en un mismo repositorio:",
    viewOnGitHub: "Ver en GitHub",
  },
  theme: { toggleLight: "Cambiar a tema claro", toggleDark: "Cambiar a tema oscuro" },
};

// French
const fr: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Compressez des images localement dans votre navigateur. Pas d'envoi, pas de compte, pas de paiement, pas de limites.",
    privacyTitle: "Politique de confidentialité | Compress",
    privacyDescription:
      "Découvrez comment le compresseur d'images privé basé sur le navigateur gère vos fichiers localement, sans téléversement.",
    termsTitle: "Conditions d'utilisation | Compress",
    termsDescription:
      "Lisez les conditions d'utilisation de l'outil gratuit de compression d'images basé sur le navigateur.",
    howItWorksTitle: "Comment ça marche | Compress",
    howItWorksDescription:
      "Découvrez comment Compress fonctionne entièrement dans votre navigateur — aucun téléversement, aucun serveur, juste des codecs open source dans un Web Worker.",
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
    howItWorks: "Comment ça marche",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Langue",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for fr
  howItWorks: {
    eyebrow: "Comment ça marche",
    heading: "Comment ça marche",
    intro:
      "Compress fonctionne entièrement dans votre navigateur. Aucun téléversement, aucun serveur, aucun compte. Vos images restent sur votre appareil.",
    simpleTitle: "Version simple",
    simpleBody: [
      "Quand vous déposez une image dans Compress, votre navigateur l'ouvre directement. Elle ne voyage jamais sur internet et rien n'est envoyé à nos serveurs.",
      "Nous réenregistrons ensuite l'image avec une recette plus serrée — un ré-emballage soigneux qui rend le fichier beaucoup plus petit sans le rendre visiblement moins beau. Vous choisissez la qualité et le format de sortie ; le navigateur fait le reste. Quand c'est terminé, vous téléchargez le fichier réduit directement depuis votre propre appareil.",
    ],
    technicalTitle: "Sous le capot",
    technicalIntro:
      "La compression s'appuie sur un ensemble de codecs open source portés du projet Squoosh vers WebAssembly. Ils sont fournis sous la forme de la famille de paquets jSquash :",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Encapsule MozJPEG, l'encodeur JPEG affiné par Mozilla. Avec perte. Le curseur de qualité correspond directement à l'échelle 1–100 de MozJPEG ; 75 est une bonne valeur par défaut pour les photos.",
      },
      {
        name: "@jsquash/png",
        description:
          "Encapsule oxipng, un optimiseur sans perte écrit en Rust. La sortie PNG est réécrite avec le plus petit flux deflate compatible. Le curseur de qualité ne s'applique pas ici — le PNG est toujours sans perte.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Encapsule l'encodeur libwebp de Google. Avec perte. Produit des fichiers environ 25 % plus petits qu'un JPEG de qualité équivalente pour la plupart des photos.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Encapsule libavif de l'Alliance for Open Media. Encodeur AV1 d'images fixes, produit les fichiers les plus petits des quatre formats. Le plus lent à l'encodage — marqué « expérimental » dans l'interface pour cette raison.",
      },
    ],
    technicalAfter: [
      "Chaque codec est un module WebAssembly — du code compilé qui tourne à une vitesse quasi native dans votre navigateur. Nous chargeons les quatre dans un Web Worker dédié, afin que le travail d'encodage se fasse hors du thread principal. C'est pour cela que la page reste réactive même quand vous compressez un lot de grandes photos.",
      "Rien ne sort du worker hormis les octets compressés, enveloppés dans un Blob et proposés au téléchargement. Aucune requête réseau ne transporte vos images à aucun moment de ce flux.",
    ],
    openSourceTitle: "Open source",
    openSourceBody:
      "Compress est open source. Le worker, l'adaptateur de codecs, le dictionnaire des 16 langues et l'interface centrée sur la vie privée vivent tous dans un même dépôt :",
    viewOnGitHub: "Voir sur GitHub",
  },
  theme: { toggleLight: "Passer au thème clair", toggleDark: "Passer au thème sombre" },
};

// Arabic (RTL)
const ar: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "اضغط الصور محليًا في متصفحك. بدون رفع، بدون حساب، بدون دفع، بدون حدود.",
    privacyTitle: "سياسة الخصوصية | Compress",
    privacyDescription:
      "تعرّف على كيفية تعامل ضاغط الصور الخاص المعتمد على المتصفح مع ملفاتك محليًا دون رفعها.",
    termsTitle: "شروط الاستخدام | Compress",
    termsDescription: "اقرأ شروط استخدام أداة ضغط الصور المجانية المعتمدة على المتصفح.",
    howItWorksTitle: "كيف يعمل | Compress",
    howItWorksDescription:
      "تعرّف على كيفية عمل Compress بالكامل داخل متصفحك — بدون رفع، بدون خادم، فقط ترميزات مفتوحة المصدر داخل Web Worker.",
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
    howItWorks: "كيف يعمل",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "اللغة",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ar
  howItWorks: {
    eyebrow: "كيف يعمل",
    heading: "كيف يعمل",
    intro:
      "يعمل Compress بالكامل داخل متصفحك. لا رفع، لا خادم، ولا حساب. صورك تبقى على جهازك.",
    simpleTitle: "الشرح المبسّط",
    simpleBody: [
      "عندما تُسقط صورة في Compress، يفتحها متصفحك مباشرة. لا تنتقل عبر الإنترنت ولا يُرسَل منها شيء إلى خوادمنا.",
      "ثم نُعيد حفظ الصورة بأسلوب أكثر إحكامًا — إعادة تعبئة دقيقة تجعل الملف أصغر بكثير دون أن يبدو الفرق ملحوظًا. أنت تختار الجودة وصيغة الإخراج، والمتصفح يقوم بالباقي. عند الانتهاء، تنزّل الملف الأصغر مباشرة من جهازك.",
    ],
    technicalTitle: "خلف الكواليس",
    technicalIntro:
      "يعتمد الضغط على مجموعة من ترميزات مفتوحة المصدر، نُقلت من مشروع Squoosh إلى WebAssembly، وتُشحن ضمن عائلة حزم jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "يغلّف MozJPEG، ترميز JPEG الذي ضبطته Mozilla. مع فقدان. شريط الجودة يقابل مباشرة سلّم 1–100 لـ MozJPEG؛ والقيمة 75 خيار افتراضي جيد للصور.",
      },
      {
        name: "@jsquash/png",
        description:
          "يغلّف oxipng، وهو مُحسِّن بدون فقدان مكتوب بلغة Rust. تُعاد كتابة مخرجات PNG بأصغر تدفق deflate متوافق. شريط الجودة لا ينطبق هنا — صيغة PNG دائمًا بدون فقدان.",
      },
      {
        name: "@jsquash/webp",
        description:
          "يغلّف ترميز libwebp من Google. مع فقدان. يُنتج ملفات أصغر بحوالي 25٪ من JPEG بجودة مماثلة في معظم الصور.",
      },
      {
        name: "@jsquash/avif",
        description:
          "يغلّف libavif من تحالف الإعلام المفتوح. ترميز ثابت بصيغة AV1، يُنتج أصغر الملفات من بين الصيغ الأربع. الأبطأ في الترميز — ولذلك يُعرض في الواجهة بوسم «تجريبي».",
      },
    ],
    technicalAfter: [
      "كل ترميز هو وحدة WebAssembly — شيفرة مُجمَّعة تعمل بسرعة قريبة من الأصل داخل متصفحك. نُحمّل الأربعة داخل Web Worker مخصّص، حتى تتم عملية الترميز خارج المسار الرئيسي. لهذا السبب تبقى الصفحة مستجيبة عند ضغط دفعة كبيرة من الصور.",
      "لا يخرج من العامل (Worker) شيء سوى البايتات المضغوطة، التي تُغلَّف في Blob وتُقدَّم لك كملف للتحميل. لا يحمل أي طلب شبكي بياناتِ صورك في أي مرحلة من هذا المسار.",
    ],
    openSourceTitle: "مفتوح المصدر",
    openSourceBody:
      "Compress مفتوح المصدر. العامل، ومحوّل الترميزات، وقاموس اللغات الستّ عشرة، والواجهة المُصمَّمة على مبدأ الخصوصية أولًا — كلها تعيش في مستودع واحد:",
    viewOnGitHub: "اطّلع على GitHub",
  },
  theme: { toggleLight: "التبديل إلى السمة الفاتحة", toggleDark: "التبديل إلى السمة الداكنة" },
};

// Bengali
const bn: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "আপনার ব্রাউজারে স্থানীয়ভাবে ছবি কম্প্রেস করুন। কোনো আপলোড নেই, কোনো অ্যাকাউন্ট নেই, কোনো পেমেন্ট নেই, কোনো সীমা নেই।",
    privacyTitle: "গোপনীয়তা নীতি | Compress",
    privacyDescription:
      "জানুন কীভাবে এই ব্যক্তিগত ব্রাউজার-ভিত্তিক ইমেজ কম্প্রেসর সার্ভারে আপলোড ছাড়াই ফাইল হ্যান্ডল করে।",
    termsTitle: "ব্যবহারের শর্তাবলী | Compress",
    termsDescription: "ফ্রি ব্রাউজার-ভিত্তিক ইমেজ কম্প্রেশন টুল ব্যবহারের শর্তাবলী পড়ুন।",
    howItWorksTitle: "এটি কীভাবে কাজ করে | Compress",
    howItWorksDescription:
      "জানুন কীভাবে Compress পুরোপুরি আপনার ব্রাউজারে চলে — কোনো আপলোড নেই, কোনো সার্ভার নেই, শুধু Web Worker-এ ওপেন-সোর্স কোডেক।",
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
    howItWorks: "এটি কীভাবে কাজ করে",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "ভাষা",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for bn
  howItWorks: {
    eyebrow: "এটি কীভাবে কাজ করে",
    heading: "এটি কীভাবে কাজ করে",
    intro:
      "Compress পুরোপুরি আপনার ব্রাউজারে চলে। কোনো আপলোড নেই, কোনো সার্ভার নেই, কোনো অ্যাকাউন্ট নেই। আপনার ছবি আপনার ডিভাইসেই থাকে।",
    simpleTitle: "সহজ ভাষায়",
    simpleBody: [
      "যখন আপনি Compress-এ একটি ছবি ড্রপ করেন, আপনার ব্রাউজার সরাসরি সেটি খোলে। ছবি ইন্টারনেটে কখনোই যায় না, এবং আমাদের সার্ভারে কিছু পাঠানো হয় না।",
      "এরপর আমরা ছবিটিকে আরও সংহত উপায়ে আবার সেভ করি — সাবধানি রি-প্যাকিং, যা ফাইলকে অনেক ছোট করে তোলে, কিন্তু চোখে স্পষ্ট পার্থক্য করে না। আপনি কোয়ালিটি ও আউটপুট ফরম্যাট বেছে নেন, বাকিটা ব্রাউজার করে। শেষ হলে, ছোট ফাইলটি আপনি সরাসরি নিজের ডিভাইস থেকে ডাউনলোড করেন।",
    ],
    technicalTitle: "ভেতরের কথা",
    technicalIntro:
      "কম্প্রেশন কয়েকটি ওপেন-সোর্স কোডেকের ওপর চলে, যেগুলো Squoosh প্রকল্প থেকে WebAssembly-এ পোর্ট করা হয়েছে। এগুলো jSquash প্যাকেজ পরিবারের আকারে আসে:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Mozilla-এর টিউন করা JPEG এনকোডার MozJPEG-কে র‍্যাপ করে। লসি। কোয়ালিটি স্লাইডার সরাসরি MozJPEG-এর 1–100 স্কেলে ম্যাপ করে; ছবির জন্য 75 একটি ভালো ডিফল্ট।",
      },
      {
        name: "@jsquash/png",
        description:
          "Rust-ভিত্তিক লসলেস অপ্টিমাইজার oxipng-কে র‍্যাপ করে। PNG আউটপুট ক্ষুদ্রতম মিলযুক্ত deflate স্ট্রিম দিয়ে আবার লেখা হয়। কোয়ালিটি স্লাইডার এখানে প্রযোজ্য নয় — PNG সর্বদা লসলেস।",
      },
      {
        name: "@jsquash/webp",
        description:
          "Google-এর libwebp এনকোডারকে র‍্যাপ করে। লসি। বেশিরভাগ ছবির ক্ষেত্রে সমমানের JPEG-এর চেয়ে প্রায় 25% ছোট ফাইল তৈরি করে।",
      },
      {
        name: "@jsquash/avif",
        description:
          "Alliance for Open Media-এর libavif-কে র‍্যাপ করে। AV1 স্টিল এনকোডার, চারটি ফরম্যাটের মধ্যে সবচেয়ে ছোট ফাইল তৈরি করে। এনকোড করতে সবচেয়ে ধীর — এই কারণেই UI-তে “পরীক্ষামূলক” হিসেবে চিহ্নিত।",
      },
    ],
    technicalAfter: [
      "প্রতিটি কোডেক একটি WebAssembly মডিউল — আপনার ব্রাউজারের ভিতরে প্রায় নেটিভ গতিতে চলা কম্পাইল করা কোড। আমরা চারটিকেই একটি ডেডিকেটেড Web Worker-এ লোড করি, তাই এনকোডিংয়ের কাজ মূল থ্রেডের বাইরে চলে। এজন্যই বড় ছবির ব্যাচ কম্প্রেস করার সময়ও পেজ সাড়া দিতে থাকে।",
      "Worker থেকে শুধুই কম্প্রেস হওয়া বাইট বের হয়, যা Blob-এ মুড়ে আপনাকে ডাউনলোডের জন্য দেওয়া হয়। এই প্রবাহের কোনো পর্যায়ে কোনো নেটওয়ার্ক অনুরোধ আপনার ছবির ডেটা বহন করে না।",
    ],
    openSourceTitle: "ওপেন সোর্স",
    openSourceBody:
      "Compress ওপেন সোর্স। Worker, কোডেক অ্যাডাপ্টার, 16 ভাষার ডিকশনারি ও গোপনীয়তা-প্রথম UI — সব এক রিপোজিটরিতে:",
    viewOnGitHub: "GitHub-এ দেখুন",
  },
  theme: { toggleLight: "লাইট থিমে স্যুইচ করুন", toggleDark: "ডার্ক থিমে স্যুইচ করুন" },
};

// Portuguese
const pt: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Comprima imagens localmente no seu navegador. Sem upload, sem conta, sem pagamento, sem limites.",
    privacyTitle: "Política de privacidade | Compress",
    privacyDescription:
      "Saiba como o compressor de imagens privado baseado no navegador lida com seus arquivos localmente, sem upload.",
    termsTitle: "Termos de uso | Compress",
    termsDescription:
      "Leia os termos para usar a ferramenta gratuita de compressão de imagens baseada no navegador.",
    howItWorksTitle: "Como funciona | Compress",
    howItWorksDescription:
      "Saiba como o Compress roda inteiramente no seu navegador — sem upload, sem servidor, apenas codecs open source dentro de um Web Worker.",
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
    howItWorks: "Como funciona",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Idioma",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for pt
  howItWorks: {
    eyebrow: "Como funciona",
    heading: "Como funciona",
    intro:
      "O Compress roda inteiramente no seu navegador. Sem upload, sem servidor e sem conta. Suas imagens ficam no seu dispositivo.",
    simpleTitle: "A versão simples",
    simpleBody: [
      "Quando você solta uma imagem no Compress, o seu navegador abre o arquivo diretamente. Ele nunca trafega pela internet, e nada é enviado para os nossos servidores.",
      "Em seguida regravamos a imagem com uma receita mais apertada — uma re-embalagem cuidadosa que torna o arquivo bem menor sem deixar diferenças visíveis. Você escolhe a qualidade e o formato de saída; o navegador faz o resto. Quando termina, você baixa o arquivo menor direto do seu próprio dispositivo.",
    ],
    technicalTitle: "Por baixo dos panos",
    technicalIntro:
      "A compressão é feita por um conjunto de codecs open source portados do projeto Squoosh para WebAssembly. Eles chegam como a família de pacotes jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Envolve o MozJPEG, o encoder de JPEG ajustado pela Mozilla. Com perda. O slider de qualidade mapeia direto na escala 1–100 do MozJPEG; 75 é um bom padrão para fotos.",
      },
      {
        name: "@jsquash/png",
        description:
          "Envolve o oxipng, um otimizador sem perda escrito em Rust. A saída PNG é reescrita com o menor fluxo deflate compatível. O slider de qualidade não se aplica aqui — PNG é sempre sem perda.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Envolve o encoder libwebp do Google. Com perda. Produz arquivos cerca de 25% menores que um JPEG de qualidade equivalente para a maioria das fotos.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Envolve o libavif da Alliance for Open Media. Encoder AV1 para imagem estática, produz os menores arquivos entre os quatro formatos. É o mais lento para codificar — por isso aparece como “experimental” na interface.",
      },
    ],
    technicalAfter: [
      "Cada codec é um módulo WebAssembly — código compilado rodando em velocidade quase nativa dentro do seu navegador. Carregamos os quatro dentro de um Web Worker dedicado, para que a codificação fique fora da thread principal. É por isso que a página continua responsiva quando você comprime um lote grande de fotos.",
      "Do worker só saem os bytes comprimidos, que são embrulhados em um Blob e oferecidos a você como download. Nenhuma requisição de rede carrega seus dados de imagem em momento algum desse fluxo.",
    ],
    openSourceTitle: "Open source",
    openSourceBody:
      "O Compress é open source. O worker, o adaptador de codecs, o dicionário de 16 idiomas e a interface privacidade-em-primeiro-lugar vivem todos no mesmo repositório:",
    viewOnGitHub: "Ver no GitHub",
  },
  theme: { toggleLight: "Mudar para tema claro", toggleDark: "Mudar para tema escuro" },
};

// Russian
const ru: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Сжимайте изображения локально в браузере. Без загрузки, без аккаунта, без оплаты, без ограничений.",
    privacyTitle: "Политика конфиденциальности | Compress",
    privacyDescription:
      "Узнайте, как браузерный сжиматель изображений обрабатывает ваши файлы локально, без отправки на сервер.",
    termsTitle: "Условия использования | Compress",
    termsDescription: "Прочтите условия использования бесплатного браузерного инструмента сжатия.",
    howItWorksTitle: "Как это работает | Compress",
    howItWorksDescription:
      "Узнайте, как Compress работает полностью в вашем браузере — без загрузки, без сервера, только открытые кодеки внутри Web Worker.",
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
    howItWorks: "Как это работает",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Язык",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ru
  howItWorks: {
    eyebrow: "Как это работает",
    heading: "Как это работает",
    intro:
      "Compress работает полностью в вашем браузере. Без загрузки, без сервера и без аккаунта. Ваши изображения остаются на вашем устройстве.",
    simpleTitle: "Если коротко",
    simpleBody: [
      "Когда вы бросаете изображение в Compress, ваш браузер открывает его напрямую. Оно не уходит в интернет, и ничего не отправляется на наши серверы.",
      "Затем мы перезаписываем изображение по более плотному рецепту — аккуратная переупаковка, после которой файл становится заметно меньше, но почти не отличается на вид. Вы выбираете качество и выходной формат; остальное делает браузер. По готовности вы скачиваете уменьшенный файл прямо со своего устройства.",
    ],
    technicalTitle: "Под капотом",
    technicalIntro:
      "Сжатие выполняется набором открытых кодеков, портированных из проекта Squoosh в WebAssembly. Они поставляются в виде семейства пакетов jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Оборачивает MozJPEG — настроенный Mozilla JPEG-кодировщик. С потерями. Ползунок качества напрямую соответствует шкале 1–100 MozJPEG; 75 — хороший вариант по умолчанию для фотографий.",
      },
      {
        name: "@jsquash/png",
        description:
          "Оборачивает oxipng — оптимизатор без потерь на Rust. PNG переписывается с минимальным совместимым потоком deflate. Ползунок качества здесь не применяется — PNG всегда без потерь.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Оборачивает кодировщик libwebp от Google. С потерями. На большинстве фотографий выдаёт файлы примерно на 25% меньше, чем JPEG сопоставимого качества.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Оборачивает libavif от Alliance for Open Media. Кодировщик неподвижных изображений на AV1; самые маленькие файлы из четырёх форматов. Самый медленный в кодировании — поэтому в интерфейсе помечен как «экспериментальный».",
      },
    ],
    technicalAfter: [
      "Каждый кодек — модуль WebAssembly, скомпилированный код, работающий внутри вашего браузера почти со скоростью нативного. Все четыре загружаются в выделенный Web Worker, поэтому кодирование идёт вне основного потока. Благодаря этому страница остаётся отзывчивой даже при сжатии большой пачки фотографий.",
      "Из воркера наружу выходят только сжатые байты, упакованные в Blob и предлагаемые вам для скачивания. Ни один сетевой запрос в этом потоке не несёт ваших данных изображений.",
    ],
    openSourceTitle: "Открытый исходный код",
    openSourceBody:
      "Compress — открытый проект. Воркер, адаптер кодеков, словарь 16 языков и интерфейс с приоритетом приватности — всё лежит в одном репозитории:",
    viewOnGitHub: "Посмотреть на GitHub",
  },
  theme: { toggleLight: "Светлая тема", toggleDark: "Тёмная тема" },
};

// Urdu (RTL)
const ur: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "اپنے براؤزر میں مقامی طور پر تصاویر کمپریس کریں۔ کوئی اپلوڈ نہیں، اکاؤنٹ نہیں، ادائیگی نہیں، حد نہیں۔",
    privacyTitle: "رازداری کی پالیسی | Compress",
    privacyDescription:
      "جانیں کہ نجی براؤزر بیسڈ امیج کمپریسر سرور اپلوڈ کے بغیر آپ کی فائلیں مقامی طور پر کیسے سنبھالتا ہے۔",
    termsTitle: "استعمال کی شرائط | Compress",
    termsDescription: "مفت براؤزر بیسڈ امیج کمپریشن ٹول استعمال کرنے کی شرائط پڑھیں۔",
    howItWorksTitle: "یہ کیسے کام کرتا ہے | Compress",
    howItWorksDescription:
      "جانیے کہ Compress آپ کے براؤزر میں مکمل طور پر کیسے چلتا ہے — کوئی اپلوڈ نہیں، کوئی سرور نہیں، صرف Web Worker میں اوپن سورس کوڈیکس۔",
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
    howItWorks: "یہ کیسے کام کرتا ہے",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "زبان",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ur
  howItWorks: {
    eyebrow: "یہ کیسے کام کرتا ہے",
    heading: "یہ کیسے کام کرتا ہے",
    intro:
      "Compress مکمل طور پر آپ کے براؤزر میں چلتا ہے۔ نہ اپلوڈ، نہ سرور، اور نہ ہی اکاؤنٹ۔ آپ کی تصاویر آپ کے ڈیوائس پر ہی رہتی ہیں۔",
    simpleTitle: "آسان وضاحت",
    simpleBody: [
      "جب آپ Compress میں کوئی تصویر ڈراپ کرتے ہیں، آپ کا براؤزر اسے براہِ راست کھول لیتا ہے۔ تصویر کبھی انٹرنیٹ پر نہیں جاتی، اور ہمارے سرور کو کچھ نہیں بھیجا جاتا۔",
      "اس کے بعد ہم تصویر کو ایک زیادہ مضبوط طریقے سے دوبارہ محفوظ کرتے ہیں — احتیاط سے کی گئی ری-پیکنگ جو فائل کو نمایاں طور پر چھوٹا کر دیتی ہے، اور نظر آنے میں فرق نہ ہونے کے برابر ہوتا ہے۔ آپ کوالٹی اور آؤٹ پٹ فارمیٹ منتخب کرتے ہیں؛ باقی کام براؤزر کرتا ہے۔ مکمل ہونے پر آپ چھوٹی فائل سیدھے اپنے ڈیوائس سے ڈاؤن لوڈ کر لیتے ہیں۔",
    ],
    technicalTitle: "اندر کی بات",
    technicalIntro:
      "کمپریشن چند اوپن سورس کوڈیکس پر چلتا ہے، جنہیں Squoosh پروجیکٹ سے WebAssembly پر پورٹ کیا گیا ہے۔ یہ jSquash پیکجز کی صورت میں آتے ہیں:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Mozilla کے ٹیون کیے گئے JPEG اینکوڈر MozJPEG کو ریپ کرتا ہے۔ لاسی۔ کوالٹی سلائیڈر براہِ راست MozJPEG کے 1–100 اسکیل سے میچ ہوتا ہے؛ تصاویر کے لیے 75 ایک اچھا ڈیفالٹ ہے۔",
      },
      {
        name: "@jsquash/png",
        description:
          "Rust پر مبنی لاسلیس آپٹیمائزر oxipng کو ریپ کرتا ہے۔ PNG آؤٹ پٹ کو ممکنہ سب سے چھوٹے deflate اسٹریم کے ساتھ دوبارہ لکھا جاتا ہے۔ کوالٹی سلائیڈر یہاں لاگو نہیں ہوتی — PNG ہمیشہ لاسلیس ہوتا ہے۔",
      },
      {
        name: "@jsquash/webp",
        description:
          "Google کے libwebp اینکوڈر کو ریپ کرتا ہے۔ لاسی۔ زیادہ تر تصاویر کے لیے، یہ ہم پلّہ کوالٹی والے JPEG سے تقریباً 25% چھوٹی فائلیں بناتا ہے۔",
      },
      {
        name: "@jsquash/avif",
        description:
          "Alliance for Open Media کے libavif کو ریپ کرتا ہے۔ AV1 اسٹل اینکوڈر، چاروں فارمیٹس میں سب سے چھوٹی فائلیں بناتا ہے۔ اینکوڈ کرنے میں سب سے سست — اسی لیے UI میں «تجرباتی» کہا گیا ہے۔",
      },
    ],
    technicalAfter: [
      "ہر کوڈک ایک WebAssembly ماڈیول ہے — کمپائل شدہ کوڈ جو آپ کے براؤزر کے اندر تقریباً نیٹیو رفتار سے چلتا ہے۔ ہم چاروں کو ایک مخصوص Web Worker میں لوڈ کرتے ہیں، تاکہ اینکوڈنگ کا کام مین تھریڈ سے باہر ہو۔ یہی وجہ ہے کہ بڑی تصاویر کے بیچ کو کمپریس کرتے وقت بھی صفحہ ریسپانسو رہتا ہے۔",
      "Worker سے سوائے کمپریس شدہ بائٹس کے کچھ باہر نہیں جاتا؛ انہیں Blob میں لپیٹ کر آپ کو ڈاؤن لوڈ کے لیے پیش کیا جاتا ہے۔ اس عمل کے کسی بھی مرحلے پر کوئی نیٹ ورک درخواست آپ کی تصویر کا ڈیٹا نہیں لے جاتی۔",
    ],
    openSourceTitle: "اوپن سورس",
    openSourceBody:
      "Compress اوپن سورس ہے۔ Worker، کوڈک اڈاپٹر، 16 زبانوں کی لغت اور رازداری-اول UI — سب ایک ہی رپوزیٹری میں ہیں:",
    viewOnGitHub: "GitHub پر دیکھیں",
  },
  theme: { toggleLight: "ہلکی تھیم پر سوئچ کریں", toggleDark: "گہری تھیم پر سوئچ کریں" },
};

// Indonesian
const id: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Kompres gambar secara lokal di peramban Anda. Tanpa unggah, tanpa akun, tanpa biaya, tanpa batas.",
    privacyTitle: "Kebijakan Privasi | Compress",
    privacyDescription:
      "Pelajari bagaimana pengompres gambar berbasis peramban menangani file Anda secara lokal tanpa diunggah.",
    termsTitle: "Ketentuan Penggunaan | Compress",
    termsDescription: "Baca ketentuan penggunaan alat kompresi gambar gratis berbasis peramban.",
    howItWorksTitle: "Cara kerja | Compress",
    howItWorksDescription:
      "Pelajari bagaimana Compress berjalan sepenuhnya di peramban Anda — tanpa unggah, tanpa server, hanya codec open source di Web Worker.",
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
    howItWorks: "Cara kerja",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Bahasa",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for id
  howItWorks: {
    eyebrow: "Cara kerja",
    heading: "Cara kerja",
    intro:
      "Compress berjalan sepenuhnya di peramban Anda. Tanpa unggah, tanpa server, dan tanpa akun. Gambar Anda tetap di perangkat Anda.",
    simpleTitle: "Versi sederhana",
    simpleBody: [
      "Saat Anda menjatuhkan gambar ke Compress, peramban Anda membukanya langsung. Gambar tidak pernah melintasi internet, dan tidak ada yang dikirim ke server kami.",
      "Kemudian kami menyimpan ulang gambar dengan resep yang lebih padat — pengemasan ulang yang cermat sehingga ukurannya jauh lebih kecil tanpa terlihat berbeda secara mencolok. Anda memilih kualitas dan format keluaran; peramban yang melakukan sisanya. Setelah selesai, Anda mengunduh berkas yang lebih kecil langsung dari perangkat Anda.",
    ],
    technicalTitle: "Di balik layar",
    technicalIntro:
      "Kompresi berjalan di atas sekumpulan codec open source yang diport dari proyek Squoosh ke WebAssembly. Mereka dirilis sebagai keluarga paket jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Membungkus MozJPEG, encoder JPEG yang disetel Mozilla. Lossy. Penggeser kualitas memetakan langsung ke skala 1–100 MozJPEG; 75 adalah default yang baik untuk foto.",
      },
      {
        name: "@jsquash/png",
        description:
          "Membungkus oxipng, pengoptimal lossless berbasis Rust. Keluaran PNG ditulis ulang dengan aliran deflate paling kecil yang cocok. Penggeser kualitas tidak berlaku di sini — PNG selalu lossless.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Membungkus encoder libwebp dari Google. Lossy. Menghasilkan berkas sekitar 25% lebih kecil daripada JPEG dengan kualitas setara untuk sebagian besar foto.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Membungkus libavif dari Alliance for Open Media. Encoder AV1 untuk citra diam, menghasilkan berkas terkecil dari keempat format. Paling lambat dalam encoding — karenanya ditandai sebagai “eksperimental” di antarmuka.",
      },
    ],
    technicalAfter: [
      "Setiap codec adalah modul WebAssembly — kode terkompilasi yang berjalan dengan kecepatan mendekati native di dalam peramban Anda. Kami memuat keempatnya di dalam Web Worker khusus, sehingga pekerjaan encoding terjadi di luar utas utama. Itulah mengapa halaman tetap responsif saat Anda mengompresi sejumlah foto besar.",
      "Yang keluar dari worker hanyalah byte terkompresi, yang dibungkus dalam Blob dan disajikan kepada Anda sebagai unduhan. Tidak ada permintaan jaringan yang membawa data gambar Anda di tahap manapun dalam alur ini.",
    ],
    openSourceTitle: "Open source",
    openSourceBody:
      "Compress adalah open source. Worker, adaptor codec, kamus 16 bahasa, dan UI yang mengutamakan privasi semuanya hidup di satu repositori:",
    viewOnGitHub: "Lihat di GitHub",
  },
  theme: { toggleLight: "Beralih ke tema terang", toggleDark: "Beralih ke tema gelap" },
};

// German
const de: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Komprimiere Bilder lokal in deinem Browser. Kein Upload, kein Konto, keine Zahlung, keine Limits.",
    privacyTitle: "Datenschutzerklärung | Compress",
    privacyDescription:
      "Erfahre, wie der private browserbasierte Bildkompressor deine Dateien lokal verarbeitet — ohne Upload.",
    termsTitle: "Nutzungsbedingungen | Compress",
    termsDescription:
      "Lies die Bedingungen für die Nutzung des kostenlosen browserbasierten Bildkompressors.",
    howItWorksTitle: "Wie es funktioniert | Compress",
    howItWorksDescription:
      "Erfahre, wie Compress vollständig in deinem Browser läuft — kein Upload, kein Server, nur Open-Source-Codecs in einem Web Worker.",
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
    howItWorks: "Wie es funktioniert",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Sprache",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for de
  howItWorks: {
    eyebrow: "Wie es funktioniert",
    heading: "Wie es funktioniert",
    intro:
      "Compress läuft vollständig in deinem Browser. Kein Upload, kein Server, kein Konto. Deine Bilder bleiben auf deinem Gerät.",
    simpleTitle: "Die einfache Erklärung",
    simpleBody: [
      "Wenn du ein Bild in Compress fallen lässt, öffnet dein Browser es direkt. Es reist nie durchs Internet, und nichts wird an unsere Server geschickt.",
      "Wir speichern das Bild dann mit einem dichteren Rezept neu — eine sorgfältige Neuverpackung, die die Datei deutlich kleiner macht, ohne dass es sichtbar schlechter aussieht. Du wählst Qualität und Ausgabeformat; den Rest macht der Browser. Wenn fertig, lädst du die kleinere Datei direkt von deinem eigenen Gerät herunter.",
    ],
    technicalTitle: "Unter der Haube",
    technicalIntro:
      "Die Kompression läuft auf einer Reihe von Open-Source-Codecs, die vom Squoosh-Projekt nach WebAssembly portiert wurden. Sie kommen als jSquash-Paketfamilie:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Kapselt MozJPEG, Mozillas getunten JPEG-Encoder. Verlustbehaftet. Der Qualitätsregler bildet direkt auf MozJPEGs 1–100-Skala ab; 75 ist ein guter Standardwert für Fotos.",
      },
      {
        name: "@jsquash/png",
        description:
          "Kapselt oxipng, einen verlustfreien Optimierer in Rust. PNG-Ausgaben werden mit dem kleinsten passenden Deflate-Strom neu geschrieben. Der Qualitätsregler gilt hier nicht — PNG ist immer verlustfrei.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Kapselt Googles libwebp-Encoder. Verlustbehaftet. Liefert für die meisten Fotos Dateien, die etwa 25 % kleiner sind als ein JPEG vergleichbarer Qualität.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Kapselt libavif der Alliance for Open Media. AV1-Stillbild-Encoder, liefert die kleinsten Dateien aller vier Formate. Am langsamsten beim Encodieren — daher in der UI als „experimentell“ gekennzeichnet.",
      },
    ],
    technicalAfter: [
      "Jeder Codec ist ein WebAssembly-Modul — kompilierter Code, der innerhalb deines Browsers fast nativ schnell läuft. Wir laden alle vier in einen eigenen Web Worker, sodass die Codierungsarbeit außerhalb des Hauptthreads passiert. Genau deshalb bleibt die Seite reaktiv, wenn du einen Stapel großer Fotos komprimierst.",
      "Aus dem Worker geht nichts heraus außer den komprimierten Bytes, die in einen Blob verpackt und dir als Download angeboten werden. In diesem Ablauf trägt keine Netzwerkanfrage deine Bilddaten irgendwohin.",
    ],
    openSourceTitle: "Open Source",
    openSourceBody:
      "Compress ist Open Source. Worker, Codec-Adapter, das Wörterbuch der 16 Sprachen und die datenschutzorientierte UI leben alle im selben Repository:",
    viewOnGitHub: "Auf GitHub ansehen",
  },
  theme: { toggleLight: "Zum hellen Theme wechseln", toggleDark: "Zum dunklen Theme wechseln" },
};

// Japanese
const ja: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "ブラウザ内でローカルに画像を圧縮します。アップロード不要、アカウント不要、料金不要、制限なし。",
    privacyTitle: "プライバシーポリシー | Compress",
    privacyDescription:
      "ブラウザベースの画像圧縮ツールがサーバーへアップロードせずにファイルをどう扱うかをご紹介します。",
    termsTitle: "利用規約 | Compress",
    termsDescription: "無料のブラウザベース画像圧縮ツールの利用規約をお読みください。",
    howItWorksTitle: "仕組み | Compress",
    howItWorksDescription:
      "Compress がどのようにあなたのブラウザだけで動くのかをご紹介します。アップロードなし、サーバーなし、Web Worker 内のオープンソースコーデックだけです。",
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
    howItWorks: "仕組み",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "言語",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for ja
  howItWorks: {
    eyebrow: "仕組み",
    heading: "仕組み",
    intro:
      "Compress はあなたのブラウザ内だけで動作します。アップロードもサーバーもアカウントも不要です。画像はあなたの端末にとどまります。",
    simpleTitle: "やさしい説明",
    simpleBody: [
      "Compress に画像をドロップすると、あなたのブラウザがその画像を直接開きます。インターネットを通って移動することはなく、当方のサーバーには何も送られません。",
      "次に、画像をよりきつい「レシピ」で再保存します — 見た目はほとんど変えないまま、ファイルを大幅に小さくする丁寧な再パッケージングです。あなたは品質と出力フォーマットを選ぶだけで、残りはブラウザが行います。完了すると、より小さくなったファイルをご自分の端末から直接ダウンロードできます。",
    ],
    technicalTitle: "内部の仕組み",
    technicalIntro:
      "圧縮は、Squoosh プロジェクトから WebAssembly に移植された一連のオープンソース・コーデックの上で動作します。これらは jSquash パッケージ群として提供されています:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Mozilla がチューニングした JPEG エンコーダ MozJPEG をラップしています。非可逆。品質スライダーは MozJPEG の 1〜100 スケールに直接対応し、写真には 75 が良いデフォルトです。",
      },
      {
        name: "@jsquash/png",
        description:
          "Rust 製の可逆オプティマイザ oxipng をラップしています。PNG 出力は、最も小さい互換 deflate ストリームで書き直されます。PNG は常に可逆なので、品質スライダーは適用されません。",
      },
      {
        name: "@jsquash/webp",
        description:
          "Google の libwebp エンコーダをラップしています。非可逆。多くの写真で、同等品質の JPEG よりおよそ 25% 小さいファイルを生成します。",
      },
      {
        name: "@jsquash/avif",
        description:
          "Alliance for Open Media の libavif をラップしています。AV1 ベースの静止画エンコーダで、4 つのフォーマットの中で最も小さいファイルになります。エンコードは最も遅く、そのため UI 上では「実験的」と表示されます。",
      },
    ],
    technicalAfter: [
      "各コーデックは WebAssembly モジュール、すなわちあなたのブラウザ内でネイティブに近い速度で動くコンパイル済みコードです。4 つすべてを専用の Web Worker にロードしているため、エンコード作業はメインスレッドの外で行われます。これが、大きな写真のバッチを圧縮していてもページが応答し続ける理由です。",
      "ワーカーから外に出るのは圧縮済みのバイト列だけで、それらは Blob にまとめられてダウンロードとして提示されます。このフローのどの段階でも、あなたの画像データを運ぶネットワークリクエストは存在しません。",
    ],
    openSourceTitle: "オープンソース",
    openSourceBody:
      "Compress はオープンソースです。ワーカー、コーデックアダプター、16 言語の辞書、プライバシー優先の UI — そのすべてが 1 つのリポジトリにあります:",
    viewOnGitHub: "GitHub で見る",
  },
  theme: { toggleLight: "ライトテーマに切り替え", toggleDark: "ダークテーマに切り替え" },
};

// Swahili
const sw: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Bana picha kienyeji katika kivinjari chako. Bila kupakia, bila akaunti, bila malipo, bila vikomo.",
    privacyTitle: "Sera ya Faragha | Compress",
    privacyDescription:
      "Jifunze jinsi mbano wa picha wa faragha unaotumika kivinjarini unavyoshughulikia faili zako kienyeji bila kupakia kwenye seva.",
    termsTitle: "Masharti ya Matumizi | Compress",
    termsDescription: "Soma masharti ya kutumia chombo cha bure cha kubana picha kinachofanya kazi kivinjarini.",
    howItWorksTitle: "Jinsi inavyofanya kazi | Compress",
    howItWorksDescription:
      "Jifunze jinsi Compress inavyofanya kazi kabisa kwenye kivinjari chako — bila kupakia, bila seva, ni codec za chanzo huria tu ndani ya Web Worker.",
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
    howItWorks: "Jinsi inavyofanya kazi",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Lugha",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for sw
  howItWorks: {
    eyebrow: "Jinsi inavyofanya kazi",
    heading: "Jinsi inavyofanya kazi",
    intro:
      "Compress hufanya kazi kabisa ndani ya kivinjari chako. Hakuna upakiaji, hakuna seva, na hakuna akaunti. Picha zako zinabaki kwenye kifaa chako.",
    simpleTitle: "Kwa lugha rahisi",
    simpleBody: [
      "Unapodondosha picha ndani ya Compress, kivinjari chako huifungua moja kwa moja. Haisafiri kupitia mtandao, wala hakuna kinachotumwa kwa seva zetu.",
      "Kisha tunaihifadhi tena picha kwa mtindo uliosongana zaidi — ufungashaji wa makini unaopunguza ukubwa wa faili sana bila kuonekana tofauti kubwa. Wewe huchagua ubora na muundo wa matokeo; kivinjari hufanya yaliyobaki. Inapokamilika, unapakua faili ndogo moja kwa moja kutoka kifaa chako.",
    ],
    technicalTitle: "Ndani ya pazia",
    technicalIntro:
      "Mbano hutegemea kundi la codec za chanzo huria zilizohamishwa kutoka mradi wa Squoosh hadi WebAssembly. Zinasambazwa kama familia ya vifurushi vya jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Inafunika MozJPEG, kichanganyaji cha JPEG kilichorekebishwa na Mozilla. Cha hasara (lossy). Sliding ya ubora inaungana moja kwa moja na kipimo cha 1–100 cha MozJPEG; 75 ni chaguo zuri kwa picha.",
      },
      {
        name: "@jsquash/png",
        description:
          "Inafunika oxipng, kiboresha cha bila hasara kilichoandikwa kwa Rust. Matokeo ya PNG yanaandikwa upya kwa mkondo mdogo zaidi wa deflate. Sliding ya ubora haifanyi kazi hapa — PNG huwa daima bila hasara.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Inafunika kichanganyaji cha libwebp kutoka Google. Cha hasara. Hutoa faili karibu 25% ndogo kuliko JPEG yenye ubora sawa kwa picha nyingi.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Inafunika libavif kutoka Alliance for Open Media. Kichanganyaji cha picha tuli cha AV1, kinatoa faili ndogo zaidi kati ya muundo wote nne. Pole zaidi katika uchanganyaji — kwa hivyo imewekwa alama ya “majaribio” kwenye UI.",
      },
    ],
    technicalAfter: [
      "Kila codec ni moduli ya WebAssembly — msimbo uliojengwa unaofanya kazi karibu na kasi ya asili ndani ya kivinjari chako. Tunapakia zote nne ndani ya Web Worker maalum, ili kazi ya kuchanganya ifanyike nje ya nyuzi kuu. Hii ndiyo sababu ukurasa unabaki ukijibu unapobana picha kubwa nyingi kwa pamoja.",
      "Kutoka kwa worker, hakuna kinachotoka isipokuwa baiti zilizobanwa, ambazo hufungwa katika Blob na kukuletea kama upakuaji. Hakuna ombi la mtandao linalobeba data ya picha yako wakati wowote katika mfumo huu.",
    ],
    openSourceTitle: "Chanzo huria",
    openSourceBody:
      "Compress ni chanzo huria. Worker, kibadilishaji cha codec, kamusi ya lugha 16, na UI inayotanguliza faragha — vyote viko katika hifadhi moja:",
    viewOnGitHub: "Tazama kwenye GitHub",
  },
  theme: { toggleLight: "Badilisha mandhari nyepesi", toggleDark: "Badilisha mandhari nyeusi" },
};

// Turkish
const tr: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Görselleri tarayıcınızda yerel olarak sıkıştırın. Yükleme yok, hesap yok, ödeme yok, sınır yok.",
    privacyTitle: "Gizlilik Politikası | Compress",
    privacyDescription:
      "Tarayıcı tabanlı özel sıkıştırıcının dosyalarınızı sunucuya yüklemeden nasıl yerel olarak işlediğini öğrenin.",
    termsTitle: "Kullanım Şartları | Compress",
    termsDescription: "Ücretsiz tarayıcı tabanlı görsel sıkıştırma aracının kullanım şartlarını okuyun.",
    howItWorksTitle: "Nasıl çalışır | Compress",
    howItWorksDescription:
      "Compress'in tamamen tarayıcınızda nasıl çalıştığını öğrenin — yükleme yok, sunucu yok, sadece Web Worker içinde açık kaynak codec'ler.",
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
    howItWorks: "Nasıl çalışır",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Dil",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for tr
  howItWorks: {
    eyebrow: "Nasıl çalışır",
    heading: "Nasıl çalışır",
    intro:
      "Compress tamamen tarayıcınızda çalışır. Yükleme, sunucu ve hesap gerekmez. Görselleriniz cihazınızda kalır.",
    simpleTitle: "Basit anlatım",
    simpleBody: [
      "Compress'e bir görsel bıraktığınızda, tarayıcınız onu doğrudan açar. İnternet üzerinden bir yere gitmez ve sunucularımıza hiçbir şey gönderilmez.",
      "Sonra görseli daha sıkı bir tarifle yeniden kaydederiz — dosyayı belirgin biçimde küçülten ama gözle farkı zor seçilen özenli bir paketleme. Kaliteyi ve çıktı formatını siz seçersiniz, gerisini tarayıcı halleder. İşlem bittiğinde küçük dosyayı doğrudan kendi cihazınızdan indirirsiniz.",
    ],
    technicalTitle: "Kaputun altında",
    technicalIntro:
      "Sıkıştırma, Squoosh projesinden WebAssembly'ye taşınmış açık kaynaklı codec'ler üzerinde çalışır. Bunlar jSquash paket ailesi olarak sunulur:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Mozilla'nın ince ayar yaptığı JPEG kodlayıcı MozJPEG'i sarmalar. Kayıplı. Kalite sürgüsü doğrudan MozJPEG'in 1–100 ölçeğine eşlenir; fotoğraflar için 75 iyi bir varsayılandır.",
      },
      {
        name: "@jsquash/png",
        description:
          "Rust tabanlı kayıpsız iyileştirici oxipng'yi sarmalar. PNG çıktısı, uyumlu en küçük deflate akışıyla yeniden yazılır. Kalite sürgüsü burada uygulanmaz — PNG her zaman kayıpsızdır.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Google'ın libwebp kodlayıcısını sarmalar. Kayıplı. Çoğu fotoğraf için eşdeğer kalitedeki JPEG'den yaklaşık %25 daha küçük dosyalar üretir.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Alliance for Open Media'nın libavif'ini sarmalar. AV1 sabit görüntü kodlayıcı, dört format arasında en küçük dosyaları üretir. Kodlamada en yavaş olanı — bu yüzden arayüzde 'deneysel' olarak işaretlenir.",
      },
    ],
    technicalAfter: [
      "Her codec bir WebAssembly modülüdür — tarayıcınızın içinde neredeyse yerel hızda çalışan derlenmiş kod. Dördünü de özel bir Web Worker içine yüklüyoruz, böylece kodlama işi ana iş parçacığının dışında yürür. Büyük fotoğraf yığınlarını sıkıştırırken sayfanın akıcı kalmasının nedeni budur.",
      "Worker'dan dışarı sıkıştırılmış baytlardan başka hiçbir şey çıkmaz; bunlar bir Blob içine sarılır ve size indirme olarak sunulur. Bu akışın hiçbir aşamasında görsel verilerinizi taşıyan bir ağ isteği bulunmaz.",
    ],
    openSourceTitle: "Açık kaynak",
    openSourceBody:
      "Compress açık kaynaktır. Worker, codec adaptörü, 16 dillik sözlük ve gizlilik-öncelikli arayüz — hepsi tek bir depoda yaşar:",
    viewOnGitHub: "GitHub'da görüntüle",
  },
  theme: { toggleLight: "Açık temaya geç", toggleDark: "Koyu temaya geç" },
};

// Vietnamese
const vi: Dictionary = {
  ...en,
  meta: {
    homeTitle: "Compress | secco.tech",
    homeDescription:
      "Nén ảnh ngay trong trình duyệt của bạn. Không tải lên, không tài khoản, không thanh toán, không giới hạn.",
    privacyTitle: "Chính sách bảo mật | Compress",
    privacyDescription:
      "Tìm hiểu cách trình nén ảnh riêng tư xử lý tệp tại chỗ trong trình duyệt mà không cần tải lên máy chủ.",
    termsTitle: "Điều khoản sử dụng | Compress",
    termsDescription: "Đọc các điều khoản khi sử dụng công cụ nén ảnh miễn phí chạy trong trình duyệt.",
    howItWorksTitle: "Cách hoạt động | Compress",
    howItWorksDescription:
      "Tìm hiểu cách Compress chạy hoàn toàn trong trình duyệt của bạn — không tải lên, không máy chủ, chỉ có các codec mã nguồn mở trong một Web Worker.",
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
    howItWorks: "Cách hoạt động",
    github: "GitHub",
    linkedin: "LinkedIn",
    languageLabel: "Ngôn ngữ",
  },
  legal: EN_LEGAL, // TODO: translate legal copy for vi
  howItWorks: {
    eyebrow: "Cách hoạt động",
    heading: "Cách hoạt động",
    intro:
      "Compress chạy hoàn toàn trong trình duyệt của bạn. Không tải lên, không máy chủ, không tài khoản. Ảnh của bạn ở lại trên thiết bị của bạn.",
    simpleTitle: "Phiên bản đơn giản",
    simpleBody: [
      "Khi bạn thả một bức ảnh vào Compress, trình duyệt mở ảnh đó trực tiếp. Ảnh không bao giờ đi qua internet, và không có gì được gửi đến máy chủ của chúng tôi.",
      "Sau đó chúng tôi lưu lại ảnh bằng một “công thức” chặt chẽ hơn — một cách đóng gói cẩn thận giúp tệp nhỏ hơn đáng kể mà nhìn gần như không khác. Bạn chọn chất lượng và định dạng đầu ra; trình duyệt làm phần còn lại. Khi xong, bạn tải tệp nhỏ hơn trực tiếp từ thiết bị của mình.",
    ],
    technicalTitle: "Bên trong",
    technicalIntro:
      "Việc nén dựa trên một tập hợp các codec mã nguồn mở, được chuyển từ dự án Squoosh sang WebAssembly. Chúng được phát hành dưới dạng họ gói jSquash:",
    codecs: [
      {
        name: "@jsquash/jpeg",
        description:
          "Bao bọc MozJPEG, bộ mã hóa JPEG được Mozilla tinh chỉnh. Có mất dữ liệu (lossy). Thanh trượt chất lượng ánh xạ trực tiếp tới thang 1–100 của MozJPEG; 75 là giá trị mặc định tốt cho ảnh chụp.",
      },
      {
        name: "@jsquash/png",
        description:
          "Bao bọc oxipng, một trình tối ưu không mất dữ liệu viết bằng Rust. Đầu ra PNG được ghi lại với dòng deflate tương thích nhỏ nhất. Thanh trượt chất lượng không áp dụng ở đây — PNG luôn luôn lossless.",
      },
      {
        name: "@jsquash/webp",
        description:
          "Bao bọc bộ mã hóa libwebp của Google. Lossy. Với hầu hết các ảnh, tạo ra tệp nhỏ hơn khoảng 25% so với JPEG cùng chất lượng.",
      },
      {
        name: "@jsquash/avif",
        description:
          "Bao bọc libavif của Alliance for Open Media. Bộ mã hóa ảnh tĩnh AV1, tạo ra các tệp nhỏ nhất trong bốn định dạng. Chậm nhất khi mã hóa — vì vậy được đánh dấu là 'thử nghiệm' trên giao diện.",
      },
    ],
    technicalAfter: [
      "Mỗi codec là một mô-đun WebAssembly — mã đã biên dịch chạy ở tốc độ gần như native bên trong trình duyệt của bạn. Chúng tôi tải cả bốn vào một Web Worker chuyên dụng, để công việc mã hóa diễn ra ngoài luồng chính. Đó là lý do trang vẫn phản hồi mượt mà khi bạn nén một loạt ảnh lớn.",
      "Không có gì rời khỏi worker ngoài các byte đã nén; chúng được gói trong một Blob và được cung cấp cho bạn dưới dạng tải xuống. Không có yêu cầu mạng nào mang dữ liệu ảnh của bạn ở bất kỳ giai đoạn nào của luồng này.",
    ],
    openSourceTitle: "Mã nguồn mở",
    openSourceBody:
      "Compress là mã nguồn mở. Worker, bộ chuyển đổi codec, từ điển 16 ngôn ngữ và giao diện ưu tiên quyền riêng tư đều nằm trong cùng một kho:",
    viewOnGitHub: "Xem trên GitHub",
  },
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
