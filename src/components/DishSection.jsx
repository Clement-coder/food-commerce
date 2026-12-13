import { plate } from '../lib/draw.js'
import { REGIONS } from '../data/dishes.js'
import Props from './Props.jsx'

export default function DishSection({ dish: d, index: i, added, onToggle }) {
  return (
    <section className="dish" id={`d${i}`} data-nav={d.fg === '#1a1712' ? 'dk' : 'lt'} style={{ '--bg': d.bg, '--fg': d.fg }}>
      <div className="dpl" dangerouslySetInnerHTML={{ __html: plate(d.k) }} />
      <Props list={d.props.slice(0, 3).map(([n, x, y, s, r]) => [n, x < 50 ? x * .6 : x, y, s * .8, r])} />
      <div className="dtx">
        <small data-r>No. 0{i + 1} — {REGIONS[i]}</small>
        <h2 data-r style={{ '--d': 1, color: d.word }}>{d.name}</h2>
        <div className="serif" data-r style={{ '--d': 2 }}>{d.sub}</div>
        <p data-r style={{ '--d': 3 }}>{d.desc}</p>
        <div className="row" data-r style={{ '--d': 4 }}>
          <span className="pr">€{d.price}</span>
          <button className={`pill add${added ? ' on' : ''}`} onClick={onToggle}>{added ? 'Added ✓' : 'Add to order'}</button>
          <a className="pill" href="#visit">Reserve</a>
        </div>
      </div>
      <div className="dnum">0{i + 1} / 06</div>
    </section>
  )
}
