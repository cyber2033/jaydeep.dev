import { ExactWaveCanvas } from '../Canvas/ExactWaveCanvas'

const CURRENT_YEAR = new Date().getFullYear()

export function ExactFooter() {
  const techStack = [
    'PyTorch',
    'FastAPI',
    'ONNX Runtime',
    'FAISS',
    'YOLO',
    'TensorFlow',
    'C++17',
    'React 19',
    'Three.js',
    'TypeScript',
  ]

  return (
    <footer id="footer">
      <ExactWaveCanvas
        id="footer-wave-canvas"
        color="#8cecff"
        particleCount={5500}
        cameraY={120}
        cameraZ={260}
        waveHeight={18}
        speed={0.75}
      />

      <div className="footer-content">
        <p className="footer-label">AI/ML Engineer & Systems Developer</p>

        <h2>
          JAYDEEP<br />
          <span>DEORE</span>
        </h2>

        <p className="footer-text">
          Engineering offline-first RAG platforms, real-time CPU computer vision pipelines,
          edge AI systems, and Modern C++17 software with a relentless focus on speed,
          reliability, and clean engineering.
        </p>

        <div className="footer-social" aria-label="Social links">
          <a href="https://github.com/cyber2033" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/jaydeep-deore" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:jaydeepdeore85@gmail.com">
            Email
          </a>
          <a href="/Jaydeep_Deore.pdf" download>
            Download CV
          </a>
        </div>

        <div className="footer-tech">
          <p className="footer-tech-label">Engineered with</p>

          <ul className="footer-tech-list">
            {techStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>

        <div className="footer-bottom">
          <span>&copy; {CURRENT_YEAR} Jaydeep Deore. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
