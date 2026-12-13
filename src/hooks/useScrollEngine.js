import { useEffect } from 'react'
import { cl, ss, lerp, seg, reduce } from '../lib/draw.js'
import { DISHES } from '../data/dishes.js'

const hexrgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const $ = id => document.getElementById(id)
const pin = el => { const r = el.getBoundingClientRect(); return cl(-r.top / (r.height - innerHeight)) }

/* Hero scroll timeline: the six dishes first, one per HERO_DISH_VH of scroll,
   then the remaining height (see #hero in styles.css) slides into "Sunday sauce".
   dish: current dish index · bar: progress through that dish (0–1)
   turn: screens scrolled into the hero · p: progress of the Sunday-sauce transition (0–1) */
export const HERO_DISH_VH = 35
export function heroScroll() {
  const el = $('hero'), vh = innerHeight, step = vh * HERO_DISH_VH / 100, n = DISHES.length
  const sc = Math.max(0, -el.getBoundingClientRect().top)
  const dish = Math.min(n - 1, Math.floor(sc / step))
  return { dish, bar: cl(sc / step - dish), turn: sc / vh, p: cl((sc - n * step) / (el.offsetHeight - vh - n * step)) }
}

/* One requestAnimationFrame loop drives every scroll-linked animation on the page. */
export default function useScrollEngine({ dishRef }) {
  useEffect(() => {
    let raf, counted = false
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .2 })
    document.querySelectorAll('[data-r],[data-rv]').forEach(e => io.observe(e))

    const secs = [...document.querySelectorAll('#hero,#six,.dish,#cucina,#tavola,#visit')]
    const dots = [...$('dots').children]
    const hs = document.querySelector('#hero .stage')
    const dishEls = [...document.querySelectorAll('.dish')]

    const loop = t => {
      const vh = innerHeight, mob = innerWidth < 760
      /* hero: dishes change on scroll (Hero.jsx), then → Sunday sauce */
      const { p, bar, turn } = heroScroll()
      const k = seg(p, .05, .6)
      $('hbar').firstElementChild.style.transform = `scaleX(${bar})`
      if (!reduce) {
        $('maj').firstElementChild.style.transform = `rotate(${turn * 40}deg)`
        document.querySelectorAll('#props .prop>div').forEach((e, j) => {
          const a = (1 - Math.cos(turn * 9.4 + j * 1.6)) / 2
          e.style.transform = `translateY(${-14 * a}px) rotate(${6 * a}deg)`
        })
      }
      if (p > .02) { const a = hexrgb(dishRef.current.bg), b = [168, 34, 27]; hs.style.backgroundColor = `rgb(${a.map((v, i) => lerp(v, b[i], k) | 0)})` }
      else hs.style.backgroundColor = dishRef.current.bg
      $('word').style.opacity = 1 - seg(p, .02, .25); $('word').style.transform = `translateY(${-k * 30}vh)`
      $('props').style.opacity = 1 - seg(p, .02, .2); $('props').style.transform = `scale(${1 + k * .4})`
      $('drips').style.opacity = 1 - seg(p, .02, .3)
      $('maj').style.transform = `translateY(${-k * 24}vh) scale(${1 - k * .25})`
      $('htb').style.transform = `translateY(${lerp(0, mob ? -22 : -30, k)}vh) scale(${lerp(1, mob ? 1.05 : .95, k)}) rotateX(${lerp(62, 48, k)}deg) rotateZ(${reduce ? 0 : turn * 60}deg)`
      $('sun').style.opacity = seg(p, .45, .65); $('sun').style.transform = `translateY(${(1 - seg(p, .45, .65)) * 30}px)`
      $('hside').style.opacity = seg(p, .5, .7); $('hmeta').style.opacity = 1 - seg(p, .02, .15)

      /* dish screens: plate rolls in and spins */
      dishEls.forEach(el => {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return
        const q = cl((vh - r.top) / (vh + r.height))
        el.firstElementChild.style.transform = `translateX(${(1 - seg(q, 0, .45)) * -40}vw) rotate(${reduce ? 0 : q * 220 - 110}deg)`
        el.querySelectorAll('.prop').forEach((pp, j) => pp.style.transform = `translateY(${(q - .5) * (j % 2 ? -90 : 70)}px)`)
      })

      /* kitchen conveyor */
      { const c = pin($('cucina')), rail = $('rail'), w = rail.scrollWidth
        rail.style.transform = `translateX(${lerp(innerWidth * .6, -(w - innerWidth * .7), c)}px)`
        $('cbig').style.transform = `translateX(${-c * 60}vw)`
        if (!reduce) rail.querySelectorAll('.spinme').forEach((s, i) => s.style.transform = `rotate(${c * 540 + i * 40}deg)`) }

      /* order for the table */
      { const v = pin($('tavola'))
        $('ltb').style.transform = `rotateX(52deg) rotateZ(${reduce ? 0 : v * 240 + t / 200 % 360}deg)`
        $('burst').style.transform = `scale(${.7 + seg(v, 0, .3) * .3})`
        $('tcap').style.opacity = seg(v, .02, .2); $('stats').style.opacity = seg(v, .1, .3)
        if (v > .12 && !counted) {
          counted = true
          document.querySelectorAll('#stats b').forEach(b => {
            const n = +b.dataset.n, t0 = performance.now()
            const step = now => { const q = cl((now - t0) / 1200); b.textContent = Math.round(n * ss(q)).toString().padStart(2, '0'); if (q < 1) requestAnimationFrame(step) }
            requestAnimationFrame(step)
          })
        } }

      /* nav colour + side dots */
      let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * .4) cur = i })
      const dk = secs[cur].dataset.nav === 'dk'
      $('nav').classList.toggle('dk', dk); $('dots').classList.toggle('dk', dk)
      dots.forEach((d, i) => d.classList.toggle('on', i === cur))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [dishRef])
}
