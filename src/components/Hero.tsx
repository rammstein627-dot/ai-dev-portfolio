export function Hero() {
  return (
    <section className="hero">
      <div className="hero__badge hero-anim d1">
        🌿 AI-Assisted Development
      </div>
      <h1 className="hero__title hero-anim d2">
        I Build <em>Games</em>
        <br />with AI
      </h1>
      <p className="hero__sub hero-anim d3">
        Claude・Manus を活用してWebゲームを高速開発。
        <br />
        アイデアをコードに変えるAI開発の実績集。
      </p>
      <div className="hero__cta hero-anim d4">
        <a href="#works" className="btn btn--dark">View Works</a>
        <a href="#stack" className="btn btn--light">Tech Stack</a>
      </div>
    </section>
  )
}
