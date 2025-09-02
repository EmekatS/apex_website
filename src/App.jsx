import React from 'react'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Features from './sections/Features'
import Meet from './sections/Meet'
import Third from './sections/Third'
import Fourth from './sections/Fourth'
import Testimonial from './sections/Testimonial'
import Footer from './sections/Footer'

const App = () => {
  return (
    <main className='flex flex-col w-full h-full space-y-3 overflow-x-hidden'>
      <Nav />
      <Hero />
      <Features />
      <Meet />
      <Third />
      <Fourth />
      <Testimonial />
      <Footer />
    </main>
  )
}

export default App