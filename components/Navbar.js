'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav>
        <div className="nav-links">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? 'active' : ''}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Link href="/" className="nav-logo">DM</Link>

        <div className="nav-social" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <div className="nav-social">
            <a href="https://www.facebook.com/onlinemarket2522" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            <a href="https://github.com/instepwebmasters-source" aria-label="GitHub"><i className="fab fa-github" /></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
            <a href="https://www.instagram.com/onlinemarket2522/" aria-label="Instagram"><i className="fab fa-instagram" /></a>
          </div>
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            style={{ color: pathname === l.href ? 'var(--white)' : 'var(--muted)' }}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  )
}
