// Renders generated SVG markup (from src/lib/draw.js). Only internal, trusted strings go here.
export default function Svg({ html, className, style }) {
  return <div className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />
}
