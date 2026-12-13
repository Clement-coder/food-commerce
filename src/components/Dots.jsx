export const SECTION_IDS = ['hero', 'six', 'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'cucina', 'tavola', 'visit']

export default function Dots() {
  return (
    <div id="dots">
      {SECTION_IDS.map(id => <a key={id} href={`#${id}`} aria-label={id} />)}
    </div>
  )
}
