import { useState } from 'react'
import d from '../data/portfolio'
export default function Header() {
  const [open, setOpen] = useState(false)
  return (<header>
    <a className="logo" href="#home">Krina’s Digital Desk</a>
    <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="nav" className={open ? 'open' : ''}>{['About','Experience','Projects','Skills','Education','Contact'].map(x =>
      <a key={x} href={'#' + x.toLowerCase()} onClick={() => setOpen(false)}>{x}</a>)}</nav>
  </header>)
}
