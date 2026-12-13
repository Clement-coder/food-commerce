import { useState } from 'react'

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

export default function Visit({ count }) {
  const [form, setForm] = useState({ name: '', date: today(), time: '19:30', guests: '4', phone: '' })
  const [msg, setMsg] = useState('')
  const set = k => e => setForm({ ...form, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    // TODO: send `form` to your backend, email service or WhatsApp here.
    setMsg(`Grazie ${form.name.trim()} — table for ${form.guests} on ${form.date} at ${form.time} requested${count ? `, with ${count} plate${count > 1 ? 's' : ''} pre-ordered` : ''}. (Demo: nothing is sent yet.)`)
  }
  return (
    <section id="visit" data-nav="dk">
      <div className="vg">
        <div className="card" data-r>
          <small>Prenota — reservations</small>
          <h2>PULL UP A CHAIR.</h2>
          <form onSubmit={submit}>
            <label className="full">Your name<input required autoComplete="name" placeholder="Ada Okafor" value={form.name} onChange={set('name')} /></label>
            <label>Date<input type="date" required value={form.date} onChange={set('date')} /></label>
            <label>Time<select value={form.time} onChange={set('time')}>{['12:30', '13:30', '18:30', '19:30', '20:30', '21:30'].map(t => <option key={t}>{t}</option>)}</select></label>
            <label>Guests<select value={form.guests} onChange={set('guests')}>{['2', '3', '4', '6', '8', '12 — the whole table'].map(t => <option key={t}>{t}</option>)}</select></label>
            <label>Phone<input type="tel" autoComplete="tel" placeholder="+234" value={form.phone} onChange={set('phone')} /></label>
            <button className="pill full" type="submit">Book the table</button>
            <p id="ok" role="status">{msg}</p>
          </form>
        </div>
        <div className="info" data-r style={{ '--d': 2 }}>
          <div><h4>FIND US</h4><p>14 Admiralty Way<br />Lekki Phase 1, Lagos</p></div>
          <div><h4>HOURS</h4><p>Tue – Thu · 12:00 – 22:30<br />Fri – Sat · 12:00 – 23:30<br />Sun · 12:00 – 21:00<br />Mon · closed, making pasta</p></div>
          <div><h4>CONTACT</h4><p>+234 800 000 0000<br />ciao@giro.example</p></div>
          <p style={{ fontSize: 12, color: '#8a7f74' }}>Sample name, menu, prices and contact details.</p>
        </div>
      </div>
    </section>
  )
}
