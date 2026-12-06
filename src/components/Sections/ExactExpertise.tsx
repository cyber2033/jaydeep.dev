import { useState } from 'react'
import { PROJECTS, type Project } from '../../data/projects'

interface ExactExpertiseProps {
  onOpenCaseStudy: (project: Project) => void
}

type FilterCategory = 'all' | 'ai' | 'vision' | 'systems'

export function ExactExpertise({ onOpenCaseStudy }: ExactExpertiseProps) {
  const [filter, setFilter] = useState<FilterCategory>('all')

  const filterMap: Record<FilterCategory, (p: Project) => boolean> = {
    all: () => true,
    ai: (p) => p.id === 'vellum' || p.id === 'kora' || p.id === 'smartkrishi',
    vision: (p) => p.id === 'kora' || p.id === 'smartkrishi',
    systems: (p) => p.id === 'smartfinance',
  }

  const filteredProjects = PROJECTS.filter(filterMap[filter])

  // Resume technical bullet points mapping from Jaydeep Deore's updated CV
  const resumeBullets: Record<string, string[]> = {
    vellum: [
      'Architected an offline-first AI study platform (FastAPI, SQLite) processing PDFs, DOCX, and YouTube transcripts via a SentenceTransformers + FAISS RAG pipeline (12.69 ms query latency).',
      'Implemented Map-Reduce T5 summarization, PyTorch NLP diagnostics, multi-format exports (PDF, DOCX, CSV), and 30 automated pytest test cases.',
    ],
    kora: [
      'Engineered a CPU-only YOLO pipeline for helmet and safety vest detection, achieving 89.86% Precision and 90.66% mAP@0.50 across 2,719 images.',
      'Optimized CPU inference with ONNX Runtime to sustain 26–31 FPS on live webcams, integrated into a local Flask dashboard with SQLite, ByteTrack, and CSV violation logging.',
    ],
    smartkrishi: [
      'Built a crop disease detection platform using EfficientNetB0 (TensorFlow/Keras) with confidence scoring and severity grading, converted to TensorFlow Lite for offline inference.',
      'Integrated multilingual voice support, weather-based disease alerts, and APMC live wait-time tracking with digital slot booking.',
    ],
    smartfinance: [
      'Developed an offline C++17 expense web app during LPU Master DSA training (Grade: A) using custom Linked Lists and in-place O(N log N) Merge Sort.',
      'Built a raw Winsock2 HTTP server with flat-file storage and interactive Chart.js visualizations without external backend frameworks.',
    ],
  }

  return (
    <section id="expertise">
      <div className="section-header">
        <p className="section-label">Selected Projects</p>

        <h2>
          Building software<br />
          <span>across every layer.</span>
        </h2>

        <p className="intro">
          A selection of projects spanning offline-first RAG engines, real-time CPU computer vision,
          TensorFlow Lite edge agritech, and Modern C++17 network systems.
        </p>

        {/* Filter Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginTop: '2rem',
            justifyContent: 'flex-start',
          }}
        >
          {[
            { id: 'all', label: 'All Projects (4)' },
            { id: 'ai', label: 'AI, NLP & Vision (3)' },
            { id: 'vision', label: 'Computer Vision & Edge (2)' },
            { id: 'systems', label: 'Systems & C++17 (1)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as FilterCategory)}
              style={{
                padding: '0.5rem 1.05rem',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontFamily: 'JetBrains Mono, monospace',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: filter === tab.id ? '#121317' : '#F0F1F5',
                color: filter === tab.id ? '#ffffff' : '#45474D',
                border: filter === tab.id ? '1px solid #121317' : '1px solid rgba(33, 34, 38, 0.12)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="expertise-grid">
        {filteredProjects.map((proj) => (
          <article key={proj.id} className="expertise-card">
            {/* Project Visual Showcase Image + Telemetry Overlay */}
            <div
              className="expertise-image"
              style={{
                position: 'relative',
                background: '#0e1015',
                minHeight: '300px',
                aspectRatio: 'auto',
                overflow: 'hidden',
              }}
            >
              <img
                src={proj.image}
                alt={proj.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  insetInline: '1rem',
                  bottom: '1rem',
                  padding: '0.65rem 0.9rem',
                  borderRadius: '0.85rem',
                  background: 'rgba(14, 16, 21, 0.84)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.72rem',
                }}
              >
                <span style={{ color: '#8cecff', fontWeight: 600 }}>{proj.shortTitle.toUpperCase()}</span>
                <span style={{ color: '#34c759', fontWeight: 600 }}>
                  {proj.metrics[0]?.label}: {proj.metrics[0]?.value}
                </span>
              </div>
            </div>

            <div className="expertise-content">
              <span className="expertise-number" aria-hidden="true">
                {proj.index}
              </span>

              <div className="project-badges">
                <span>{proj.badge}</span>
                <span className="project-badge-link">{proj.category.split('·')[0]}</span>
              </div>

              <h3>{proj.title.split('—')[0]}</h3>

              <p style={{ marginBottom: '1rem' }}>{proj.lead}</p>

              {/* Exact Resume Key Technical Highlights */}
              {resumeBullets[proj.id] && (
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 1.25rem 0',
                    fontSize: '0.84rem',
                    color: 'var(--theme-surface-on-surface-variant)',
                    lineHeight: 1.55,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  {resumeBullets[proj.id].map((bullet, bIdx) => (
                    <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span style={{ color: '#0071e3', fontSize: '0.9rem', lineHeight: '1.25', fontWeight: 700 }}>&bull;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className="expertise-tags">
                {proj.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="project-links">
                <button
                  onClick={() => onOpenCaseStudy(proj)}
                  className="project-link"
                  type="button"
                >
                  View Case Study
                </button>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    className="project-link project-link-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
