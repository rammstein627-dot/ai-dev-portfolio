import { useInView } from '../hooks/useInView'

export function Contact() {
  const { ref, isVisible } = useInView()

  return (
    <section id="contact">
      <hr className="divider" />
      <div
        className={`contact-section fade-in${isVisible ? ' is-visible' : ''}`}
        ref={ref}
      >
        <div className="section-inner">
          <h2 className="contact__title">Let's Connect</h2>
          <p className="contact__sub">
            AIを活用した開発について、気軽にご連絡ください。
          </p>
          <div className="contact__links">
            <a
              href="https://github.com/rammstein627-dot"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--dark"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
