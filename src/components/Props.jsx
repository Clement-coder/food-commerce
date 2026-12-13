import { P } from '../lib/draw.js'

// Floating ingredients. list items: [name, x%, y%, size(vmin), rotation]
export default function Props({ list }) {
  return list.map(([n, x, y, s, r], i) => (
    <div key={i} className="prop in"
      style={{ left: `${x}%`, top: `${y}%`, width: `${s}vmin`, height: `${s}vmin`, rotate: `${r}deg`, '--dl': `${-i * 1.3}s`, '--dl2': `${i * 90}ms` }}>
      <div dangerouslySetInnerHTML={{ __html: P[n] }} />
    </div>
  ))
}
