import { useEffect, useState } from 'react'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#" className="nav__logo">
        ai<span>.dev</span>
      </a>
      <ul className="nav__links">
        <li><a href="#works"   className="nav__link">Works</a></li>
        <li><a href="#stack"   className="nav__link">Stack</a></li>
        <li><a href="#contact" className="nav__link">Contact</a></li>
      </ul>
    </nav>
  )
}
