import { useEffect, useMemo, useState } from 'react'
import { DISHES } from '../data/dishes.js'
import { majolica, plate, table, rn } from '../lib/draw.js'
import Props from './Props.jsx'
import { heroScroll } from '../hooks/useScrollEngine.js'

const f = n => n.toFixed(1)
function dripPath() {
  let d = 'M0 0 H1000 V60 '
  const n = 18
  for (let i = n; i >= 0; i--) {
    const x = i * 1000 / n, w = rn(14, 30), L = rn(70, 260)
    d += `L${f(x + w)} 60 L${f(x + w)} ${f(L)} A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x)} ${f(L)} L${f(x)} 60 `
  }
  return d + 'Z'
}

const HERO_PLATES = [
  { k: 'spag', x: -.17, y: -.2, s: .28 }, { k: 'pesto', x: .17, y: -.2, s: .28 },
  { k: 'carbonara', x: -.3, y: .06, s: .26 }, { k: 'tartufo', x: .3, y: .06, s: .26 },
  { k: 'nero', x: 0, y: -.34, s: .24 }, { k: 'limone', x: 0, y: .04, s: .3 },
]

/* Giant dish name: old word slides out, new word slides in letter by letter */
function Word({ dish }) {
  const [words, setWords] = useState([{ id: 0, dish, phase: 'in' }])
  useEffect(() => {
    const id = Date.now()
    setWords(w => [...w.filter(x => x.phase !== 'out').map(x => ({ ...x, phase: 'out' })), { id, dish, phase: '' }])
    const r = requestAnimationFrame(() => requestAnimationFrame(() =>
      setWords(w => w.map(x => x.id === id ? { ...x, phase: 'in' } : x))))
    const t = setTimeout(() => setWords(w => w.filter(x => x.phase !== 'out')), 700)
    return () => { cancelAnimationFrame(r); clearTimeout(t) }
  }, [dish])
  return (
    <div id="word" aria-live="polite">
      {words.map(w => (
        <div key={w.id} className={`w ${w.phase}`} style={{ color: w.dish.word }}>
          {[...w.dish.name].map((c, j) => <span key={j} style={{ '--i': j }}>{c}</span>)}
        </div>
      ))}
    </div>
  )
}

export default function Hero({ dishRef }) {
  const [i, setI] = useState(0)
  const d = DISHES[i]
  dishRef.current = d
  const drip = useMemo(dripPath, [i])
  const maj = useMemo(majolica, [])
  const tableSvg = useMemo(table, [])
  const mobile = typeof window !== 'undefined' && window.innerWidth < 760

  /* the dish on screen follows the scroll position (see heroScroll) */
  useEffect(() => {
    const on = () => setI(heroScroll().dish)
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])

  return (
    <section id="hero" className="pin" data-nav="lt">
      <div className="stage" style={{ backgroundColor: d.bg }}>
        <svg id="drips" key={`dr${i}`} viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d={drip} style={{ fill: d.drip }} />
        </svg>
        <div id="maj" dangerouslySetInnerHTML={{ __html: maj }} />
        <Word dish={d} />
        <div id="props" key={`p${i}`}>
          <Props list={d.props.map(([n, x, y, s, r]) => [n, x, y, mobile ? s * 1.5 : s, r])} />
        </div>
        <div id="htbl">
          <div className="tb" id="htb">
            <div className="tbsvg" dangerouslySetInnerHTML={{ __html: tableSvg }} />
            {HERO_PLATES.map((p, j) => (
              <div key={j} className="pl" style={{ width: `${p.s * 100}%`, height: `${p.s * 100}%`, left: `${50 + (p.x - p.s / 2) * 100}%`, top: `${50 + (p.y - p.s / 2) * 100}%` }}
                dangerouslySetInnerHTML={{ __html: plate(p.k) }} />
            ))}
          </div>
        </div>
        <div id="hmeta">
          <b>{`0${i + 1} / 06`}</b>
          <div id="hbar"><i /></div>
          <span>{d.sub}</span>
        </div>
        <div id="sun">
          <div className="serif">Sunday sauce,<br />every day.</div>
          <p>Six hours on the stove, San Marzano tomatoes, a Parmigiano rind and basil from the window box.</p>
          <a className="pill solid" href="#six">See the six plates</a>
        </div>
        <div id="hside">
          <div><b>06</b>pastas</div><div><b>07:00</b>dough is rolled</div><div><b>01</b>long table</div>
        </div>
      </div>
    </section>
  )
}
