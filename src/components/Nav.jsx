import { useEffect, useRef } from 'react'

export default function Nav({ count }) {
  const cart = useRef(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    cart.current?.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 300 })
  }, [count])
  return (
    <nav id="nav">
      <a className="logo" href="#hero"><i />GIRO</a>
      <div className="links">
        <a href="#six">Menu</a><a href="#cucina">Kitchen</a><a href="#tavola">The table</a><a href="#visit">Visit</a>
      </div>
      <a className="pill" id="cart" href="#visit" ref={cart}>Reserve <b><span>{count}</span></b></a>
    </nav>
  )
}
