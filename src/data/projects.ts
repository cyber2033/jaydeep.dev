export interface Project {
  id: string
  index: string
  title: string
  shortTitle: string
  category: string
  badge: string
  year: string
  client: string
  role: string
  duration: string
  deliverables: string
  callout: string
  lead: string
  challenge: string
  solution: string
  metrics: { label: string; value: string }[]
  tags: string[]
  accent: string
  image: string
  githubUrl?: string
  palette: { name: string; hex: string }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'vellum',
    index: '01',
    title: 'VELLUM — Local-First AI Study & NLP Evaluation Engine',
    shortTitle: 'VELLUM',
    category: 'Local-First AI · RAG & NLP',
    badge: 'Dec 2026',
    year: 'Dec 2026',
    client: 'Offline Knowledge & NLP Systems',
    role: 'Architect & Full-Stack AI Engineer',
    duration: 'Dec 2026',
    deliverables: 'FastAPI + SQLite Platform, SentenceTransformers + FAISS RAG, Map-Reduce T5, 30 Pytest Cases',
    callout: '12.69 ms FAISS RAG Query Latency: Offline-first study engine with Map-Reduce T5 summarization, PyTorch NLP diagnostics, and 30 automated pytest cases.',
    lead: 'An offline-first AI study platform built with FastAPI and SQLite that ingests PDFs, DOCX files, and YouTube transcripts through a low-latency SentenceTransformers + FAISS RAG pipeline.',
    challenge:
      'Students and researchers working with large PDFs, DOCX notes, and long YouTube lecture transcripts need fast semantic retrieval and summarization without cloud lock-in, API latency, or brittle unverified pipelines.',
    solution:
      'Architected a completely offline-first FastAPI and SQLite platform backed by SentenceTransformers embeddings and a FAISS vector index achieving 12.69 ms query latency. Implemented Map-Reduce T5 summarization, PyTorch NLP diagnostics, multi-format exports (PDF, DOCX, CSV), and 30 automated pytest test cases.',
    metrics: [
      { label: 'RAG Query Latency', value: '12.69 ms' },
      { label: 'Automated Tests', value: '30 pytest' },
      { label: 'Vector Index', value: 'FAISS + ST' },
      { label: 'Summarization', value: 'Map-Reduce T5' },
    ],
    tags: ['Python', 'FastAPI', 'PyTorch', 'Hugging Face (T5)', 'SentenceTransformers', 'FAISS', 'Scikit-learn', 'SQLite'],
    accent: '#0071e3',
    image: '/projects/vellum.jpg',
    githubUrl: 'https://github.com/cyber2033/Vellum',
    palette: [
      { name: 'Deep Ink', hex: '#121118' },
      { name: 'Off-White', hex: '#FAF9F6' },
      { name: 'Electric Cyan', hex: '#8cecff' },
      { name: 'Emerald Test', hex: '#34c759' },
    ],
  },
  {
    id: 'kora',
    index: '02',
    title: 'KORA — Real-Time PPE Safety Compliance Engine',
    shortTitle: 'KORA',
    category: 'Computer Vision · Edge Inference',
    badge: 'Nov 2026',
    year: 'Nov 2026',
    client: 'Industrial Safety & Edge Vision',
    role: 'Computer Vision & Systems Engineer',
    duration: 'Nov 2026',
    deliverables: 'CPU-Only YOLO Pipeline, ONNX Runtime Optimization, ByteTrack, Flask + SQLite Dashboard',
    callout: '90.66% mAP@0.50 at 26–31 FPS on CPU: Hardware-efficient PPE detection optimized with ONNX Runtime and live Flask + SQLite violation logging.',
    lead: 'A CPU-only YOLO pipeline for real-time helmet and safety vest compliance detection, achieving 89.86% Precision and 90.66% mAP@0.50 across 2,719 images while sustaining 26–31 FPS on live webcams.',
    challenge:
      'Industrial safety monitoring on standard edge hardware rarely has dedicated GPUs available. Achieving reliable PPE detection in real time without dropping frames or missing violation logs requires aggressive CPU inference optimization.',
    solution:
      'Engineered an Ultralytics YOLO detection pipeline trained across 2,719 images for helmet and safety vest detection (89.86% Precision, 90.66% mAP@0.50). Exported and optimized inference through ONNX Runtime with ByteTrack tracking to sustain 26–31 FPS on live webcams, integrated into a local Flask dashboard with SQLite and CSV violation logging.',
    metrics: [
      { label: 'mAP@0.50', value: '90.66%' },
      { label: 'Precision', value: '89.86%' },
      { label: 'CPU Webcam FPS', value: '26–31 FPS' },
      { label: 'Training Dataset', value: '2,719 Images' },
    ],
    tags: ['Python', 'PyTorch', 'Ultralytics (YOLO)', 'OpenCV', 'ONNX Runtime', 'Flask', 'SQLite', 'ByteTrack'],
    accent: '#34c759',
    image: '/projects/kora.jpg',
    githubUrl: 'https://github.com/cyber2033/Kora',
    palette: [
      { name: 'Deep Ink', hex: '#121118' },
      { name: 'Clinical White', hex: '#FFFFFF' },
      { name: 'Safety Green', hex: '#34c759' },
      { name: 'Alert Amber', hex: '#ffb020' },
    ],
  },
  {
    id: 'smartkrishi',
    index: '03',
    title: 'Smart Krishi AI — AI-Powered Agriculture Platform',
    shortTitle: 'Smart Krishi',
    category: 'Edge Vision · Agritech',
    badge: 'SIH 2026',
    year: 'Sep 2026',
    client: 'Smart India Hackathon 2026 (LPU Internal Round)',
    role: 'Lead AI/ML & System Architect',
    duration: 'Sep 2026',
    deliverables: 'EfficientNetB0 Model, TensorFlow Lite Edge Runtime, Multilingual Voice, APMC Slot Booking',
    callout: 'EfficientNetB0 + TFLite: Offline crop disease detection with confidence scoring, severity grading, multilingual voice support, and APMC live slot booking.',
    lead: 'Selected in the LPU internal round (Gear UP Season 5) of Smart India Hackathon 2026 — an AI agriculture platform pairing TensorFlow Lite offline crop diagnosis with multilingual voice support and APMC wait-time tracking.',
    challenge:
      'Rural farmers often experience unreliable internet connectivity and regional language barriers, while agricultural markets (APMCs) suffer from uncoordinated wait times during harvest peaks.',
    solution:
      'Built a crop disease detection platform powered by EfficientNetB0 (TensorFlow/Keras) with confidence scoring and severity grading, converted to TensorFlow Lite for offline edge inference. Integrated multilingual voice support, weather-based disease alerts, and APMC live wait-time tracking with digital slot booking.',
    metrics: [
      { label: 'Vision Backbone', value: 'EfficientNetB0' },
      { label: 'Offline Runtime', value: 'TFLite Edge' },
      { label: 'SIH 2026 Status', value: 'LPU Selected' },
      { label: 'Market Module', value: 'APMC Live Slots' },
    ],
    tags: ['Python', 'TensorFlow', 'Keras', 'TensorFlow Lite', 'React', 'Node.js', 'MongoDB'],
    accent: '#0071e3',
    image: '/projects/smartkrishi.jpg',
    githubUrl: 'https://github.com/cyber2033/AgrovaAI',
    palette: [
      { name: 'Earth Ink', hex: '#16151E' },
      { name: 'Clean White', hex: '#FFFFFF' },
      { name: 'Apple Blue', hex: '#0071e3' },
      { name: 'Harvest Leaf', hex: '#34c759' },
    ],
  },
  {
    id: 'smartfinance',
    index: '04',
    title: 'Smart Finance Manager — Modern C++17 & Winsock2 Engine',
    shortTitle: 'Smart Finance',
    category: 'Systems · Modern C++17',
    badge: 'Jul 2026',
    year: 'Jul 2026',
    client: 'LPU CPE Master DSA Training (Grade: A)',
    role: 'Systems & Algorithm Engineer',
    duration: 'Jul 2026',
    deliverables: 'Custom Linked Lists, In-Place O(N log N) Merge Sort, Winsock2 HTTP Server, Flat-File Store, Chart.js',
    callout: 'Modern C++17 + Winsock2 HTTP: Offline expense engine built from scratch without external backend frameworks, using custom Linked Lists and in-place O(N log N) Merge Sort.',
    lead: 'An offline Modern C++17 expense web application developed during LPU Master DSA training (Grade: A), backed by custom Linked Lists, in-place O(N log N) Merge Sort, a raw Winsock2 HTTP server, flat-file storage, and Chart.js.',
    challenge:
      'Understanding low-level memory management, socket I/O, and algorithmic complexity requires building without high-level server abstractions — managing heap nodes, sorting, persistence, and HTTP framing directly in C++17.',
    solution:
      'Implemented custom Linked List data structures with deterministic memory handling and an in-place O(N log N) Merge Sort for transaction ordering. Exposed local REST endpoints via a custom Winsock2 HTTP server backed by flat-file persistence and visualized analytics with Chart.js.',
    metrics: [
      { label: 'Language Standard', value: 'Modern C++17' },
      { label: 'Sort Complexity', value: 'O(N log N)' },
      { label: 'Server Stack', value: 'Winsock2 HTTP' },
      { label: 'Training Grade', value: 'Grade A (LPU)' },
    ],
    tags: ['Modern C++17', 'Linked Lists', 'Merge Sort', 'Winsock2 HTTP', 'Flat-File Storage', 'Chart.js'],
    accent: '#0071e3',
    image: '/projects/smartfinance.jpg',
    githubUrl: 'https://github.com/cyber2033',
    palette: [
      { name: 'Deep Ink', hex: '#121118' },
      { name: 'Canvas White', hex: '#FFFFFF' },
      { name: 'Apple Blue', hex: '#0071e3' },
      { name: 'Systems Amber', hex: '#ffb020' },
    ],
  },
]

export function getProject(id: string) {
  return PROJECTS.find((p) => p.id === id)
}
