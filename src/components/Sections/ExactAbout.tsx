export function ExactAbout() {
  const pillars = [
    {
      icon: '🧠',
      title: 'Local-First RAG & NLP Systems',
      desc: 'Building offline-first AI platforms with FastAPI, SentenceTransformers + FAISS (12.69 ms query latency), Map-Reduce T5 summarization, and PyTorch diagnostics.',
    },
    {
      icon: '👁️',
      title: 'Real-Time Edge & CPU Vision',
      desc: 'Optimizing YOLO PPE compliance models with ONNX Runtime (26–31 FPS on CPU, 90.66% mAP@0.50) and TensorFlow Lite for offline edge inference.',
    },
    {
      icon: '⚙️',
      title: 'Algorithms & Modern C++17',
      desc: '200+ LeetCode problems solved, 5-Star Gold Badge in HackerRank C (620/620 pts), custom Linked Lists, O(N log N) Merge Sort, and Winsock2 HTTP.',
    },
  ]

  return (
    <section id="about">
      <div className="section-header">
        <p className="section-label">About me</p>
        <h2>
          Engineering intelligence<br />
          <span>beyond the interface.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <p className="about-lead">
            I am a Computer Science and Engineering (AI &amp; ML) undergraduate at Lovely Professional University, building offline-first RAG platforms, real-time computer vision pipelines, and systems-level software.
          </p>

          <p>
            Recently, I architected <strong>VELLUM</strong> — an offline-first AI study and NLP evaluation engine powered by FastAPI, SentenceTransformers, and FAISS with 12.69 ms query latency and 30 automated pytest test cases — alongside <strong>KORA</strong>, a CPU-only YOLO safety compliance engine running at 26–31 FPS via ONNX Runtime.
          </p>

          <p>
            From engineering quantized edge vision models for crop diagnosis in <strong>Smart Krishi AI</strong> (selected in the LPU internal round of Smart India Hackathon 2026) to writing an offline <strong>Smart Finance Manager</strong> in Modern C++17 with custom Linked Lists and a Winsock2 HTTP server, my focus is clean architecture and measurable performance.
          </p>

          {/* 3 Core Engineering Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.75rem', marginBottom: '1.75rem' }}>
            {pillars.map((p) => (
              <div
                key={p.title}
                style={{
                  background: 'var(--theme-surface-surface-container)',
                  border: '1px solid var(--theme-outline-variant)',
                  borderRadius: '16px',
                  padding: '1.15rem',
                }}
              >
                <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{p.icon}</div>
                <h4 style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--theme-surface-on-surface)', marginBottom: '0.35rem' }}>
                  {p.title}
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--theme-surface-on-surface-variant)', lineHeight: 1.55, margin: 0 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">12.69ms</span>
              <span className="stat-label">Vellum RAG Latency</span>
            </div>

            <div className="stat">
              <span className="stat-number">90.66%</span>
              <span className="stat-label">Kora mAP@0.50</span>
            </div>

            <div className="stat">
              <span className="stat-number">200+</span>
              <span className="stat-label">LeetCode Solved</span>
            </div>

            <div className="stat">
              <span className="stat-number">620/620</span>
              <span className="stat-label">HackerRank C Gold</span>
            </div>
          </div>
        </div>

        <div className="about-photo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ position: 'relative', width: '100%', borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.12)', boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)' }}>
            <img
              src="/jaydeep-portrait.png"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src = '/portfolio.png'
              }}
              alt="Jaydeep Deore"
              className="about-image"
              width="800"
              height="1000"
              loading="lazy"
              style={{ display: 'block', width: '100%', height: 'auto', objectFit: 'cover' }}
            />
          </div>

          {/* Active Availability Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              background: 'rgba(21, 128, 61, 0.08)',
              border: '1px solid rgba(21, 128, 61, 0.25)',
              fontSize: '0.78rem',
              color: '#15803d',
              fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#16a34a',
                boxShadow: '0 0 8px rgba(22, 163, 74, 0.6)',
                display: 'inline-block',
              }}
            />
            <span>Open for AI/ML Roles &amp; Engineering Internships</span>
          </div>
        </div>
      </div>
    </section>
  )
}
