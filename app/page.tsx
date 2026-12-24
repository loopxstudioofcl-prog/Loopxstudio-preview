// app/page.jsx
import Hero from './components/Hero'
import About from './components/About'
import Works from './components/Works'
import Services from './components/Services'
import Connect from './components/Connect'
// import { ReactLenis } from 'lenis/react'

export default function Home() {
  return (
    <>
      {/* <ReactLenis root > */}
      <Hero />
      <About />
      <Works />
      <Services />
      <Connect />
      {/* </ReactLenis > */}
    </>
  )
}
