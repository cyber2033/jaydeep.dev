import { useEffect, useRef, useState } from 'react'
import { PROJECTS, type Project } from '../../data/projects'

interface ExactLabProps {
  onOpenCaseStudy: (project: Project) => void
}

interface LedgerNode {
  id: number
  amount: number
  label: string
  sorted: boolean
}

export function ExactLab({ onOpenCaseStudy }: ExactLabProps) {
  const smartFinance = PROJECTS.find((p) => p.id === 'smartfinance') || PROJECTS[3]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<LedgerNode[]>([
    { id: 1, amount: 420, label: '0x01', sorted: true },
    { id: 2, amount: 185, label: '0x02', sorted: true },
    { id: 3, amount: 640, label: '0x03', sorted: false },
    { id: 4, amount: 290, label: '0x04', sorted: true },
    { id: 5, amount: 510, label: '0x05', sorted: false },
    { id: 6, amount: 120, label: '0x06', sorted: true },
    { id: 7, amount: 760, label: '0x07', sorted: true },
  ])
  const [telemetry, setTelemetry] = useState({ nodeCount: 128, requests: 3420, sortMode: 'IN-PLACE' })

  // 60 FPS live Linked List + Merge Sort canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let frame = 0

    const render = () => {
      frame++
      const width = canvas.width
      const height = canvas.height
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = '#0a0a0d'
      ctx.fillRect(0, 0, width, height)

      // Subtle background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)'
      ctx.lineWidth = 1
      for (let x = 0; x < width; x += 20) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      // Moving pointer sweep
      const scanX = (frame * 1.8) % width
      const grad = ctx.createLinearGradient(scanX - 45, 0, scanX, 0)
      grad.addColorStop(0, 'rgba(140, 236, 255, 0)')
      grad.addColorStop(1, 'rgba(140, 236, 255, 0.32)')
      ctx.fillStyle = grad
      ctx.fillRect(scanX - 45, 0, 45, height)

      // Draw Linked List Nodes + pointer arrows
      const activeNodes = nodesRef.current
      const count = activeNodes.length
      const slotW = (width - 28) / count
      const baseBottom = height - 18
      const maxBarH = height - 42

      activeNodes.forEach((node, i) => {
        const x = 14 + i * slotW
        const barW = slotW - 10
        const barH = Math.max((node.amount / 800) * maxBarH, 24)
        const y = baseBottom - barH

        ctx.fillStyle = node.sorted ? '#8cecff' : '#34c759'
        ctx.strokeStyle = 'rgba(255,255,255,0.2)'
        ctx.lineWidth = 1

        ctx.beginPath()
        ctx.roundRect(x, y, barW, barH, 4)
        ctx.fill()
        ctx.stroke()

        // Pointer connector arrow to next node
        if (i < count - 1) {
          const arrowY = baseBottom - 12
          ctx.strokeStyle = 'rgba(140, 236, 255, 0.55)'
          ctx.beginPath()
          ctx.moveTo(x + barW, arrowY)
          ctx.lineTo(x + slotW, arrowY)
          ctx.stroke()
        }

        ctx.fillStyle = '#0a0a0d'
        ctx.font = '9px "JetBrains Mono", monospace'
        ctx.fillText(`₹${node.amount}`, x + 5, y + 14)

        ctx.fillStyle = 'rgba(255,255,255,0.65)'
        ctx.font = '8px "JetBrains Mono", monospace'
        ctx.fillText(node.label, x + 5, height - 5)
      })

      animId = requestAnimationFrame(render)
    }

    render()

    const interval = setInterval(() => {
      const next = nodesRef.current.map((n) => ({ ...n }))
      const idx = Math.floor(Math.random() * next.length)
      const pair = (idx + 1) % next.length
      const tmp = next[idx].amount
      next[idx].amount = next[pair].amount
      next[pair].amount = tmp
      next[idx].sorted = !next[idx].sorted
      nodesRef.current = next

      setTelemetry((s) => ({
        nodeCount: 124 + Math.floor(Math.random() * 12),
        requests: s.requests + 1,
        sortMode: s.requests % 2 === 0 ? 'IN-PLACE' : 'MERGED',
      }))
    }, 2200)

    return () => {
      cancelAnimationFrame(animId)
      clearInterval(interval)
    }
  }, [])

  return (
    <section id="engineering-lab">
      <div className="section-header">
        <p className="section-label">Engineering Lab</p>

        <h2>
          Systems &amp; DSA<br />
          <span>built from first principles.</span>
        </h2>

        <p className="intro">
          Low-level systems work in Modern C++17 — custom Linked Lists, in-place O(N log N) Merge Sort,
          manual memory management, and a raw Winsock2 HTTP server.
        </p>
      </div>

      <article className="lab-card">
        <div
          className="lab-image"
          style={{
            background: '#121317',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '340px',
            aspectRatio: 'auto',
          }}
        >
          <div style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ color: '#8cecff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34c759', display: 'inline-block' }}></span>
                C++17 LINKED LIST &amp; MERGE SORT
              </span>
              <span style={{ color: '#34c759' }}>WINSOCK2 HTTP</span>
            </div>

            {/* Live 60 FPS HTML5 Canvas */}
            <div style={{ width: '100%', height: '110px', borderRadius: '0.75rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '1rem' }}>
              <canvas
                ref={canvasRef}
                width={560}
                height={110}
                style={{ width: '100%', height: '100%', display: 'block' }}
              />
            </div>

            {/* Real-time telemetry specs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ background: '#0a0a0d', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ color: '#6f7278', fontSize: '0.7rem', display: 'block' }}>LIST NODES</span>
                <span style={{ color: '#8cecff', fontSize: '0.9rem', fontWeight: 600 }}>{telemetry.nodeCount} nodes</span>
              </div>
              <div style={{ background: '#0a0a0d', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ color: '#6f7278', fontSize: '0.7rem', display: 'block' }}>SORT PASS</span>
                <span style={{ color: '#34c759', fontSize: '0.9rem', fontWeight: 600 }}>{telemetry.sortMode}</span>
              </div>
              <div style={{ background: '#0a0a0d', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ color: '#6f7278', fontSize: '0.7rem', display: 'block' }}>HTTP 200 OPS</span>
                <span style={{ color: '#e1e6ec', fontSize: '0.9rem', fontWeight: 600 }}>{telemetry.requests}</span>
              </div>
            </div>

            <div style={{ background: '#0a0a0d', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.75rem', color: '#b7bfd9' }}>
              <span style={{ color: '#6f7278' }}>// Modern C++17 Custom Linked List In-Place Sort</span><br />
              &gt; void mergeSort(Node** headRef); // O(N log N) + Winsock2 + Chart.js
            </div>
          </div>
        </div>

        <div className="lab-content">
          <p className="lab-number">LPU MASTER DSA TRAINING &bull; GRADE A</p>
          <h3>Smart Finance Manager</h3>
          <p>
            An offline Modern C++17 expense web application built during LPU&apos;s Master Data Structures &amp;
            Algorithms training (Jul 2026). Powered by custom Linked Lists, in-place O(N log N) Merge Sort,
            a Winsock2 HTTP server, flat-file storage, and Chart.js analytics.
          </p>

          <ul className="lab-tags">
            <li>Modern C++17</li>
            <li>Custom Linked Lists</li>
            <li>O(N log N) Merge Sort</li>
            <li>Winsock2 HTTP</li>
            <li>Flat-File Storage</li>
            <li>Chart.js</li>
          </ul>

          <div className="project-links" style={{ marginTop: '2rem' }}>
            <button
              onClick={() => onOpenCaseStudy(smartFinance)}
              className="project-link"
              type="button"
            >
              Open Case Study
              <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>arrow_forward</span>
            </button>
            {smartFinance.githubUrl && (
              <a
                href={smartFinance.githubUrl}
                className="project-link project-link-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>open_in_new</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  )
}
