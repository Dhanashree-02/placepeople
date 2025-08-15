import React from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar(){
  return (
    <header className="nav">
      <div className="container row">
        <a href="#" style={{fontWeight:800, letterSpacing:'-.2px'}}>PlacePeople</a>
        <nav>
          <ul>
            {links.map(l => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
