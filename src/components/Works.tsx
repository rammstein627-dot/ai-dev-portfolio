import { useInView } from '../hooks/useInView'
import { works } from '../data/works'
import tetrisImg from '../assets/tetris.png'
import puyoImg   from '../assets/puyo.png'

const IMAGES: Record<string, string> = {
  tetris: tetrisImg,
  puyo:   puyoImg,
}

export function Works() {
  const { ref, isVisible } = useInView()

  return (
    <section id="works">
      <hr className="divider" />
      <div className="section-inner" ref={ref}>
        <p className="eyebrow">Portfolio</p>
        <h2 className="section-title">Works</h2>
        <div className="works__grid">
          {works.map((work, i) => (
            <article
              key={work.id}
              className={`card fade-in${isVisible ? ' is-visible' : ''}${i === 1 ? ' delay-2' : ' delay-1'}`}
            >
              <div className="card__thumb">
                <img src={IMAGES[work.image]} alt={work.title} loading="lazy" />
                <div className="card__overlay">
                  <a
                    href={work.url}
                    target={work.url !== '#' ? '_blank' : undefined}
                    rel={work.url !== '#' ? 'noopener noreferrer' : undefined}
                    className="card__play"
                  >
                    ▶ Play
                  </a>
                </div>
              </div>
              <div className="card__body">
                <h3 className="card__title">{work.title}</h3>
                <p className="card__desc">{work.description}</p>
                <div className="tags">
                  {work.tags.map(tag => (
                    <span
                      key={tag.label}
                      className={`tag${tag.green ? ' tag--green' : ''}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
