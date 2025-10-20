import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>© {new Date().getFullYear()} Pollitos & Pingüinos Shop</div>
      <div className="small">Funciona sin conexión (PWA)</div>
      <div className="small">Hecho con ❤️ para los que aman los peluches adorables</div>
    </footer>
  )
}