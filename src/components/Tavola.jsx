import { useMemo } from 'react'
import { plate, majolica, table } from '../lib/draw.js'

const RIM = ['spag', 'pesto', 'limone', 'tartufo', 'nero', 'carbonara', 'spag', 'pesto', 'tartufo', 'carbonara']
const STATS = [[12, 'seats at the table'], [41, "years of nonna's recipes"], [6, 'pastas, nothing more']]

export default function Tavola() {
  const tableSvg = useMemo(table, [])
  const maj = useMemo(majolica, [])
  return (
    <section id="tavola" className="pin" data-nav="lt">
      <div className="stage">
        <div id="burst">
          <div className="rays">
            <svg viewBox="-50 -50 100 100">
              {Array.from({ length: 36 }, (_, i) => <path key={i} d="M-1.6 -30 L0 -49 L1.6 -30Z" fill="#14248a" transform={`rotate(${i * 10})`} />)}
            </svg>
          </div>
          <svg viewBox="-50 -50 100 100" style={{ position: 'absolute', inset: 0 }}>
            <circle r="31" fill="#2347d6" />
            <text y="-12" textAnchor="middle" fontFamily="Anton" fontSize="17" fill="#1a33b0" letterSpacing="1">TAVOLA</text>
          </svg>
        </div>
        <div id="ltbl">
          <div className="tb" id="ltb">
            <div className="tbsvg" dangerouslySetInnerHTML={{ __html: tableSvg }} />
            {RIM.map((k, i) => {
              const a = i / RIM.length * 6.283, r = .38, s = .14
              return <div key={i} className="pl" style={{ width: `${s * 100}%`, height: `${s * 100}%`, left: `${50 + (Math.cos(a) * r - s / 2) * 100}%`, top: `${50 + (Math.sin(a) * r - s / 2) * 100}%` }}
                dangerouslySetInnerHTML={{ __html: plate(k) }} />
            })}
            <div className="pl" style={{ width: '22%', height: '22%', left: '39%', top: '39%' }} dangerouslySetInnerHTML={{ __html: maj }} />
          </div>
        </div>
        <div id="tcap">
          <small>La tavola — the experience</small>
          <h2>ORDER FOR<br />THE TABLE.</h2>
          <span className="serif">Everything turns.</span>
          <p>Choose any four plates and we bring them all at once on our turning table. Spin it, share it, argue over the last forkful.</p>
        </div>
        <div id="stats">
          {STATS.map(([n, l]) => <div key={l}><b data-n={n}>00</b><span>{l}</span></div>)}
        </div>
      </div>
    </section>
  )
}
