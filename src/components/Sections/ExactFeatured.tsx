import { PROJECTS, type Project } from '../../data/projects'

interface ExactFeaturedProps {
  onOpenCaseStudy: (project: Project) => void
}

export function ExactFeatured({ onOpenCaseStudy }: ExactFeaturedProps) {
  const vellum = PROJECTS.find((p) => p.id === 'vellum') || PROJECTS[0]

  return (
    <div className="featured-project">
      <div className="featured-project-content">
        <p className="project-eyebrow">Main project &bull; Dec 2026</p>
        <div className="project-badges">
          <span>Offline-First AI</span>
          <span className="project-badge-link">RAG &amp; NLP Engine</span>
        </div>

        <h3>VELLUM</h3>
        <p>
          An offline-first AI study and NLP evaluation engine built with FastAPI and SQLite — processing PDFs,
          DOCX files, and YouTube transcripts via a SentenceTransformers + FAISS RAG pipeline (12.69 ms query latency),
          Map-Reduce T5 summarization, PyTorch diagnostics, and 30 automated pytest test cases.
        </p>

        <div className="project-tech">
          <span>Python</span>
          <span>FastAPI</span>
          <span>PyTorch</span>
          <span>Hugging Face (T5)</span>
          <span>SentenceTransformers</span>
          <span>FAISS</span>
          <span>SQLite</span>
        </div>

        <div className="project-links">
          <button
            onClick={() => onOpenCaseStudy(vellum)}
            className="project-link"
            type="button"
          >
            View Case Study
          </button>
          {vellum.githubUrl && (
            <a
              href={vellum.githubUrl}
              className="project-link project-link-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      <div
        className="featured-project-visual"
        style={{
          position: 'relative',
          background: '#0e1015',
          borderRadius: '1.5rem',
          overflow: 'hidden',
          minHeight: '340px',
        }}
      >
        <img
          src={vellum.image}
          alt={vellum.title}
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
            padding: '0.85rem 1rem',
            borderRadius: '1rem',
            background: 'rgba(14, 16, 21, 0.82)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.75rem',
          }}
        >
          <span style={{ color: '#8cecff', fontWeight: 600 }}>VELLUM RAG &bull; 12.69 ms</span>
          <span style={{ color: '#34c759', fontWeight: 600 }}>30/30 PYTEST PASSED</span>
        </div>
      </div>
    </div>
  )
}
