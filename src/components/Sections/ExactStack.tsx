export function ExactStack() {
  const stackCategories = [
    {
      number: '01',
      title: 'AI, ML & Computer Vision',
      desc: 'Deep learning, offline-first RAG pipelines, NLP evaluation, and hardware-efficient edge vision.',
      items: [
        'PyTorch',
        'TensorFlow',
        'Keras',
        'TensorFlow Lite',
        'Scikit-learn',
        'Hugging Face (T5)',
        'SentenceTransformers',
        'YOLO (Ultralytics)',
        'OpenCV',
        'ByteTrack',
        'LangChain',
        'RAG',
        'ONNX Runtime',
      ],
    },
    {
      number: '02',
      title: 'Programming Languages',
      desc: 'Compiled and interpreted languages for AI pipelines, competitive programming, and systems engineering.',
      items: [
        'Python',
        'Modern C++17',
        'C (5-Star Gold 620/620)',
        'JavaScript',
        'TypeScript',
      ],
    },
    {
      number: '03',
      title: 'Web, APIs & Backends',
      desc: 'Local-first REST backends, low-level socket servers, and reactive data visualization interfaces.',
      items: [
        'FastAPI',
        'Flask',
        'React',
        'Node.js',
        'Winsock2 HTTP',
        'Chart.js',
        'REST APIs',
      ],
    },
    {
      number: '04',
      title: 'Vector Stores & Data Layer',
      desc: 'High-speed vector similarity indexing, relational persistence, and scientific data processing.',
      items: [
        'FAISS',
        'ChromaDB',
        'SQLite',
        'MongoDB',
        'PostgreSQL',
        'Pandas',
        'NumPy',
        'Flat-File Storage',
      ],
    },
    {
      number: '05',
      title: 'Tools, Testing & Core CS',
      desc: 'Version control, containerization, automated testing, and foundational algorithmic rigor.',
      items: [
        'Git',
        'GitHub',
        'Docker',
        'VS Code',
        'pytest',
        'Data Structures & Algorithms',
        'Memory Management',
        'O(N log N) Merge Sort',
        'Three.js / WebGL',
      ],
    },
  ]

  return (
    <section id="skills">
      <div className="section-header">
        <p className="section-label">Technology Stack</p>

        <h2>
          Tools behind<br />
          <span>the systems.</span>
        </h2>

        <p className="intro">
          Technologies, frameworks, and engineering tools used to build offline-first RAG engines,
          real-time CPU vision pipelines, and Modern C++17 systems.
        </p>
      </div>

      <div className="stack-rows">
        {stackCategories.map((cat) => (
          <article key={cat.number} className="stack-row">
            <span className="stack-number">{cat.number}</span>

            <div className="stack-info">
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
            </div>

            <ul className="stack-list">
              {cat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
