import { DISHES } from '../data/dishes.js'
import { plate } from '../lib/draw.js'

export default function Cucina() {
  return (
    <section id="cucina" className="pin" data-nav="lt">
      <div className="stage">
        <div id="cbig">la cucina · la cucina ·</div>
        <div id="ccap">
          <h3>FROM THE PASS<br />TO YOUR PLATE.</h3>
          <p>Every plate leaves the kitchen within ninety seconds of the pasta leaving the water.</p>
        </div>
        <div id="rwrap">
          <div id="rail">
            {DISHES.map(d => (
              <div className="cp" key={d.k}>
                <div className="spinme" dangerouslySetInnerHTML={{ __html: plate(d.k) }} />
                <em>{d.name}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
