/* SVG generators for food, plates, table and ingredients.
   Returns SVG markup strings; rendered via <Svg html=.../>. */
/* ================= helpers ================= */
let seed=11;export const R=()=>(seed=Math.imul(seed^seed>>>15,1|seed)+0x6D2B79F5|0,((seed^seed>>>7)>>>0)/4294967296);
export const rn=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)],f=n=>n.toFixed(1);
export const cl=t=>Math.max(0,Math.min(1,t)),ss=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>ss(cl((p-a)/(b-a)));
export const reduce=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ================= food drawing ================= */
export function strands(n,cols,w,rad,len){let s='';for(let i=0;i<n;i++){const a=rn(0,6.28),r=Math.sqrt(R())*rad;let x=Math.cos(a)*r,y=Math.sin(a)*r,d=`M${f(x)} ${f(y)}`,h=rn(0,6.28);for(let k=0;k<3;k++){h+=rn(-1.6,1.6);const cx=x+Math.cos(h)*len,cy=y+Math.sin(h)*len;h+=rn(-1.4,1.4);x=cx+Math.cos(h)*len;y=cy+Math.sin(h)*len;const m=Math.hypot(x,y);if(m>rad+3){x*=(rad+3)/m;y*=(rad+3)/m}d+=` Q${f(cx)} ${f(cy)} ${f(x)} ${f(y)}`}s+=`<path d="${d}" stroke="${pick(cols)}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}return s}
const leaf=(x,y,r,s=1)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s})"><path d="M0 -7 C5 -3 5 3 0 7 C-5 3 -5 -3 0 -7Z" fill="#3f8f2a"/><path d="M0 -7 C5 -3 5 3 0 7Z" fill="#2f7a1f"/><path d="M0 -6V6" stroke="#9fd06a" stroke-width=".5"/></g>`;
const tom=(x,y,r=3.4)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#d8261c"/><circle cx="${f(x-r*.35)}" cy="${f(y-r*.35)}" r="${r*.3}" fill="#ff8a6c" opacity=".75"/>`;
const crumbs=(n,c,rad=20)=>{let s='';for(let i=0;i<n;i++){const a=rn(0,6.28),r=rn(0,rad);s+=`<rect x="${f(Math.cos(a)*r)}" y="${f(Math.sin(a)*r)}" width="1.6" height="1.2" fill="${pick(c)}" transform="rotate(${f(rn(0,90))})"/>`}return s};
export const shrimp=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-9 2 C-9 -9 7 -11 9 -1 C10 4 6 8 2 7" stroke="#e8492c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-8 1 C-8 -8 6 -10 8 -1" stroke="#ff9b6b" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2.6"/><path d="M2 7 L-3 12 L5 11Z" fill="#c22d18"/><circle cx="8.5" cy="-3" r=".9" fill="#111"/><path d="M9 -2 q9 -9 14 -2 M9 -1 q7 -4 11 1" stroke="#e8492c" stroke-width=".5" fill="none"/></g>`;
const yolk=(x,y,r=5.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f29a12"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mound)"/><ellipse cx="${x-r*.35}" cy="${y-r*.35}" rx="${r*.35}" ry="${r*.22}" fill="#ffd98a" opacity=".85"/>`;
const mush=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-5 0 Q-5 -5 0 -5 Q5 -5 5 0 Z" fill="#7a4a24"/><rect x="-1.6" y="-.5" width="3.2" height="5" rx="1.2" fill="#e9d6b4"/></g>`;
const SAUCE={pesto:'#4d7a24',spag:'#b3311c',limone:'#e9cf6a',tartufo:'#6b4426',nero:'#121214',carbonara:'#e7b84a'};
function food(k){
 let t=`<circle r="25" fill="${SAUCE[k]}" filter="url(#soft)" opacity=".9"/>`;
 if(k==='pesto'){for(let i=0;i<42;i++){const a=rn(0,6.28),r=Math.sqrt(R())*19;t+=`<path d="M-4 0 q2 -3 4 0 q2 3 4 0" transform="translate(${f(Math.cos(a)*r)} ${f(Math.sin(a)*r)}) rotate(${f(rn(0,180))})" stroke="${pick(['#86b03f','#6f9b2c','#9cc452','#5c8a25'])}" stroke-width="2.9" fill="none" stroke-linecap="round"/>`}t+=leaf(4,-4,50,1.1)+leaf(-3,-8,-20,.8)+crumbs(22,['#fff6d8','#f3e2b0'])+`<circle cx="-7" cy="6" r="1.7" fill="#f3e2b0"/><circle cx="8" cy="7" r="1.5" fill="#f3e2b0"/>`}
 if(k==='spag'){t+=strands(48,['#f2b64a','#e8a23b','#f6c862','#d98a2c'],1.7,19,6)+`<g opacity=".9">${strands(12,['#c2321b','#a8261a'],2.3,16,4)}</g>`+tom(-9,6,3.2)+tom(10,-8,3)+leaf(-3,-6,30,1.1)+leaf(4,-9,-40,.8)+crumbs(30,['#fff6d8'])}
 if(k==='limone'){t+=strands(50,['#f7dc8a','#f3d070','#fae6a6','#eec35a'],1.6,19,6)+crumbs(40,['#f2d22a','#e8c21c'],18)+`<path d="M12 -14 a9 9 0 0 1 8 10 z" fill="#f6d63a" stroke="#e6bd1c"/>`+leaf(-6,-5,20,1)+crumbs(20,['#fffbe8'])}
 if(k==='tartufo'){t+=strands(18,['#efc06c','#e3ab55','#f4cd80'],4.4,17,6);for(let i=0;i<9;i++)t+=mush(f(rn(-15,15)),f(rn(-15,15)),f(rn(0,360)));for(let i=0;i<30;i++)t+=`<circle cx="${f(rn(-17,17))}" cy="${f(rn(-17,17))}" r="${f(rn(.5,1.3))}" fill="#2a1a0e"/>`;t+=yolk(2,-1,5.5)+crumbs(16,['#fff6d8'])}
 if(k==='nero'){t+=strands(56,['#1b1b1e','#2b2b30','#0d0d10','#36363c'],1.6,19,6)+shrimp(-6,-8,-20,1)+shrimp(8,3,110,.95)+shrimp(-7,9,200,.9)+`<path d="M14 -17 a8 8 0 0 1 9 9 z" fill="#f4d23c" stroke="#e8c02a"/>`;for(let i=0;i<14;i++)t+=`<circle cx="${f(rn(-16,16))}" cy="${f(rn(-16,16))}" r=".9" fill="${pick(['#4f9a2f','#d8261c'])}"/>`}
 if(k==='carbonara'){t+=strands(50,['#f5d27a','#efc35f','#f9dd92','#e6b54c'],1.7,19,6);for(let i=0;i<16;i++)t+=`<rect x="-2" y="-1.6" width="4" height="3.2" rx=".8" fill="${pick(['#b5532a','#c96a3a','#9a4220'])}" transform="translate(${f(rn(-15,15))} ${f(rn(-15,15))}) rotate(${f(rn(0,90))})"/>`;t+=crumbs(50,['#1a1410','#2a221c'],17)+yolk(0,-2,5)+crumbs(24,['#fff6d8'])}
 return t;
}
const cache={};
export function plate(k){if(cache[k])return cache[k];return cache[k]=`<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="47" fill="url(#pg)"/><circle r="45.5" fill="none" stroke="#2440a8" stroke-width="1.4"/><circle r="47" fill="none" stroke="#d8ccb6" stroke-width=".6"/><circle r="34" fill="#f5f1e7"/><circle r="34" fill="none" stroke="#ddd2bf" stroke-width="1.2"/>${food(k)}<circle r="27" fill="url(#mound)" opacity=".5"/></svg>`}
export function majolica(){let s=`<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" fill="#fbf8f1"/><circle r="48" fill="none" stroke="#1f3a9e" stroke-width="1.2"/>`;
 for(let i=0;i<20;i++)s+=`<path d="M0 -46 C4.5 -41 3.5 -35 0 -31 C-3.5 -35 -4.5 -41 0 -46Z" fill="#1f3a9e" transform="rotate(${i*18})"/><circle cy="-44" r="1" fill="#1f3a9e" transform="rotate(${i*18+9})"/>`;
 s+=`<circle r="29" fill="none" stroke="#1f3a9e" stroke-width=".8"/>`;
 for(let i=0;i<12;i++)s+=`<path d="M0 -27 C6 -20 4 -12 0 -8 C-4 -12 -6 -20 0 -27Z" fill="none" stroke="#1f3a9e" stroke-width="1.1" transform="rotate(${i*30})"/><path d="M0 -24 L0 -11" stroke="#1f3a9e" stroke-width=".6" transform="rotate(${i*30})"/>`;
 for(let i=0;i<24;i++)s+=`<circle cy="-30.5" r=".7" fill="#e0a21c" transform="rotate(${i*15})"/>`;
 return s+`<circle r="7" fill="#1f3a9e"/><circle r="3.5" fill="#e0a21c"/><circle r="49" fill="url(#mound)" opacity=".35"/></svg>`}
export function table(){const bands=Array.from({length:28},(_,i)=>`<rect x="-60" y="${-60+i*4.5}" width="120" height="${f(rn(1.4,3.6))}" fill="${pick(['#7a3410','#913f12','#5e2508','#a64d18','#b8622a'])}" opacity="${f(rn(.5,.9))}"/>`).join('');
 return `<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49.6" fill="#3d1704"/><g clip-path="url(#tcl)"><rect x="-55" y="-55" width="110" height="110" fill="#c4651f"/><g filter="url(#swirl)">${bands}</g><circle r="48" fill="url(#wsh)"/></g><circle r="48" fill="none" stroke="#e8954a" stroke-width=".5" opacity=".7"/></svg>`}

/* ingredient props */
export const P={
 basil:`<svg viewBox="-50 -50 100 100"><path d="M0 40 Q-2 10 2 -20" stroke="#2f6e1e" stroke-width="3" fill="none"/>${leaf(-14,-8,-50,4)}${leaf(15,-6,50,4)}${leaf(0,-26,0,4.2)}${leaf(-10,16,-70,3)}${leaf(12,18,70,3)}</svg>`,
 tomato:`<svg viewBox="-50 -50 100 100"><path d="M-30 -38 Q0 -30 10 -40 M-8 -33 L-12 -10 M12 -36 L18 -12 M-26 -36 L-30 -14" stroke="#3f7a22" stroke-width="2.5" fill="none"/>${[[-12,4,15],[18,6,14],[-30,2,12],[3,28,15]].map(([x,y,r])=>tom(x,y,r)).join('')}<path d="M-12 -12 l-5 -4 m5 4 l5 -4 m-5 4 v-6" stroke="#3f7a22" stroke-width="2"/></svg>`,
 lemon:`<svg viewBox="-50 -50 100 100"><circle r="42" fill="#f2c71c"/><circle r="38" fill="#fbf2c4"/><circle r="34" fill="#f6dc5a"/>${Array.from({length:10},(_,i)=>`<path d="M0 0 L0 -33" stroke="#fdf6d4" stroke-width="2.2" transform="rotate(${i*36})"/>`).join('')}<circle r="4" fill="#fdf6d4"/></svg>`,
 lemonw:`<svg viewBox="-50 -50 100 100"><path d="M-40 10 A40 40 0 0 1 40 10 Z" fill="#f2c71c"/><path d="M-35 10 A35 35 0 0 1 35 10 Z" fill="#f6dc5a"/>${Array.from({length:6},(_,i)=>`<path d="M0 10 L0 -24" stroke="#fdf6d4" stroke-width="2" transform="rotate(${-75+i*30} 0 10)"/>`).join('')}</svg>`,
 mush:`<svg viewBox="-50 -50 100 100"><path d="M-12 -4 Q-16 36 0 40 Q16 36 12 -4 Z" fill="#efe1c6"/><path d="M-12 30 q12 6 24 0" stroke="#d9c6a2" stroke-width="2" fill="none"/><path d="M-38 0 Q-36 -36 0 -38 Q36 -36 38 0 Q20 8 0 6 Q-20 8 -38 0Z" fill="#7b4320"/><path d="M-26 -22 Q-10 -32 8 -30" stroke="#a8673a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></svg>`,
 truffle:`<svg viewBox="-50 -50 100 100"><circle r="32" fill="#2a1c14"/>${Array.from({length:60},()=>`<circle cx="${f(rn(-26,26))}" cy="${f(rn(-26,26))}" r="${f(rn(1,3))}" fill="${pick(['#3d2a1e','#1a110b','#4a3526'])}"/>`).join('')}<path d="M-10 -10 q20 -8 24 10" stroke="#5b4233" stroke-width="2" fill="none"/></svg>`,
 chilli:`<svg viewBox="-50 -50 100 100"><path d="M-30 30 Q-20 -10 20 -28 Q28 -30 26 -20 Q-2 0 -24 36 Q-30 40 -30 30Z" fill="#d4201a"/><path d="M-20 18 Q-6 -8 16 -22" stroke="#ff6a52" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M22 -26 q6 -10 14 -10" stroke="#3f7a22" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
 prawn:`<svg viewBox="-50 -50 100 100">${shrimp(0,0,-30,3.4)}</svg>`,
 egg:`<svg viewBox="-50 -50 100 100"><path d="M-36 -4 L-30 -10 L-24 -2 L-16 -12 L-8 -2 L0 -12 L8 -2 L16 -12 L24 -2 L30 -10 L36 -4 Q36 36 0 38 Q-36 36 -36 -4Z" fill="#f4e9d8"/><path d="M-36 -4 Q-36 36 0 38 Q-20 30 -26 0Z" fill="#e0cfb6"/><ellipse cy="-2" rx="26" ry="8" fill="#fff8ec"/>${yolk(0,-6,14)}</svg>`,
 garlic:`<svg viewBox="-50 -50 100 100"><path d="M0 -40 Q4 -30 6 -24 Q34 -12 30 14 Q24 38 0 38 Q-24 38 -30 14 Q-34 -12 -6 -24 Q-4 -30 0 -40Z" fill="#f6efe3"/><path d="M-6 -24 Q-18 8 -8 36 M6 -24 Q18 8 8 36 M0 -24 V38" stroke="#dcccb4" stroke-width="2" fill="none"/></svg>`,
 parm:`<svg viewBox="-50 -50 100 100"><path d="M-36 24 L30 -30 L38 26 Z" fill="#f2df9a"/><path d="M30 -30 L38 26 L44 22 L36 -32Z" fill="#c99a3a"/>${Array.from({length:10},()=>`<circle cx="${f(rn(0,26))}" cy="${f(rn(0,18))}" r="${f(rn(1,2.4))}" fill="#e3c872"/>`).join('')}</svg>`
};


