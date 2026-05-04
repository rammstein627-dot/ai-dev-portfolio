import { useInView } from '../hooks/useInView'

const STACK = [
  { icon: '🤖', label: 'Claude (Anthropic)' },
  { icon: '⚡', label: 'Manus' },
  { icon: '▲', label: 'Next.js' },
  { icon: '⚛', label: 'React' },
  { icon: '📘', label: 'TypeScript' },
  { icon: '🎨', label: 'Tailwind CSS' },
  { icon: '🚀', label: 'Vercel' },
]

export function Stack() {
  const { ref, isVisible } = useInView()

  return (
    <section className="stack-section" id="stack">
      <div className="section-inner" ref={ref}>
        <p className="eyebrow">Tools &amp; Tech</p>
        <h2 className="section-title">Stack</h2>
        <div className="stack__grid">
          {STACK.map((item, i) => (
            <div
              key={item.label}
              className={`stack-item fade-in${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
