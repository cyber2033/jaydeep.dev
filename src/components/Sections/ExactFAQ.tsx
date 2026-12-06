import { useState } from 'react'

export function ExactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: 'What types of machine learning and software systems do you build?',
      a: 'I specialize in offline-first RAG platforms and NLP evaluation engines (FastAPI, SentenceTransformers, FAISS, T5), real-time CPU computer vision pipelines (YOLO, ONNX Runtime, ByteTrack), edge agritech models (TensorFlow Lite), and Modern C++17 systems software.',
    },
    {
      q: 'How do you achieve real-time computer vision on CPU-only hardware?',
      a: 'In KORA, I trained an Ultralytics YOLO pipeline across 2,719 images (89.86% Precision, 90.66% mAP@0.50) and exported it to ONNX Runtime with ByteTrack tracking — sustaining 26–31 FPS on standard CPU webcams with local Flask and SQLite logging.',
    },
    {
      q: 'Why build offline-first AI systems like VELLUM and Smart Krishi AI?',
      a: 'Cloud dependencies break in rural fields, study environments, and privacy-sensitive workflows. Combining local vector stores (FAISS + SQLite in VELLUM at 12.69 ms query latency) with quantized TensorFlow Lite models keeps inference fast, private, and reliable without constant internet.',
    },
    {
      q: 'How do you combine systems programming with AI engineering?',
      a: 'Beyond Python and PyTorch, I write Modern C++17 and C from scratch — including a custom Winsock2 HTTP server, Linked Lists, and in-place O(N log N) Merge Sort in Smart Finance Manager, backed by 200+ LeetCode problems and a 5-Star Gold Badge (620/620) in HackerRank C.',
    },
    {
      q: 'How do you verify reliability before shipping?',
      a: 'With reproducible benchmarks and automated testing: 30 automated pytest test cases in VELLUM, quantitative precision and mAP@0.50 validation across 2,719 images in KORA, and strict algorithmic complexity bounds in C++17.',
    },
  ]

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq">
      <div className="section-header">
        <p className="section-label">Frequently Asked Questions</p>

        <h2>
          Questions about<br />
          <span>how I build software.</span>
        </h2>

        <p className="intro">
          Everything from offline-first RAG pipelines and ONNX edge vision
          to Modern C++17 engineering and automated testing.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx
          return (
            <article
              key={faq.q}
              className={`faq-item ${isOpen ? 'is-open' : ''}`}
            >
              <button
                className="faq-question"
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
              >
                <span>{faq.q}</span>
                <span className="faq-icon">+</span>
              </button>

              <div
                className="faq-answer"
                style={{
                  height: isOpen ? 'auto' : 0,
                  opacity: isOpen ? 1 : 0,
                  paddingBottom: isOpen ? '1rem' : 0,
                }}
              >
                <p>{faq.a}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
