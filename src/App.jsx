import { useRef, useState } from 'react'
import { DISHES } from './data/dishes.js'
import { DEFS } from './lib/defs.js'
import Nav from './components/Nav.jsx'
import Dots from './components/Dots.jsx'
import Hero from './components/Hero.jsx'
import SixPlates from './components/SixPlates.jsx'
import DishSection from './components/DishSection.jsx'
import Cucina from './components/Cucina.jsx'
import Tavola from './components/Tavola.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import useScrollEngine from './hooks/useScrollEngine.js'

export default function App() {
  const dishRef = useRef(DISHES[0])
  const [order, setOrder] = useState(() => new Set())
  const toggle = i => setOrder(o => { const n = new Set(o); n.has(i) ? n.delete(i) : n.add(i); return n })
  useScrollEngine({ dishRef })

  return (
    <>
      {/* shared SVG filters & gradients used by every plate and table */}
      <div dangerouslySetInnerHTML={{ __html: DEFS }} />
      <Nav count={order.size} />
      <Dots />
      <Hero dishRef={dishRef} />
      <SixPlates />
      {DISHES.map((d, i) => <DishSection key={d.k} dish={d} index={i} added={order.has(i)} onToggle={() => toggle(i)} />)}
      <Cucina />
      <Tavola />
      <Visit count={order.size} />
      <Footer />
    </>
  )
}
