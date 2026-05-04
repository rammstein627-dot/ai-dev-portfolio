import { Nav }     from './components/Nav'
import { Hero }    from './components/Hero'
import { Works }   from './components/Works'
import { Stack }   from './components/Stack'
import { Contact } from './components/Contact'
import { Footer }  from './components/Footer'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Works />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
