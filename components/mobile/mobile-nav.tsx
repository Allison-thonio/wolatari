'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MessageCircle, Phone, X } from 'lucide-react'

export type MobileOutlet = {
  slug: string
  name: string
  area: string
  phoneE164: string
  whatsappE164: string
  hoursNote?: string
}

const PRIMARY_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/outlets', label: 'Outlets' },
  { href: '/about', label: 'About' },
]

const SECONDARY_LINKS = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
]

export function MobileNav({ outlets }: { outlets: MobileOutlet[] }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const lastYRef = useRef(0)
  const pushedHistoryRef = useRef(false)

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 8)
      if (!open) {
        if (y > 96 && y > lastYRef.current + 6) setHidden(true)
        else if (y < lastYRef.current - 6 || y <= 96) setHidden(false)
      }
      lastYRef.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  const closeMenu = useCallback((fromPopState = false) => {
    setOpen(false)
    if (!fromPopState && pushedHistoryRef.current) {
      pushedHistoryRef.current = false
      window.history.back()
    }
  }, [])

  function openMenu() {
    setHidden(false)
    setOpen(true)
    if (!pushedHistoryRef.current) {
      window.history.pushState({ wolatariMenu: true }, '')
      pushedHistoryRef.current = true
    }
  }

  // Close menu on route change
  useEffect(() => {
    if (open) {
      pushedHistoryRef.current = false
      setOpen(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Body scroll lock, Escape, popstate, and focus trap
  useEffect(() => {
    if (!open) {
      menuBtnRef.current?.focus({ preventScroll: true })
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus({ preventScroll: true })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(false)
        return
      }
      if (event.key === 'Tab' && overlayRef.current) {
        const focusable = [...overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )].filter((el) => el.offsetParent !== null)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    function onPopState() {
      pushedHistoryRef.current = false
      closeMenu(true)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', onPopState)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', onPopState)
    }
  }, [open, closeMenu])

  const barClass = [
    'm-nav-bar',
    isHome && !scrolled ? 'is-transparent' : 'is-solid',
    hidden && !open ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="mobile-only">
      <header className={barClass}>
        <Link href="/" className="m-wordmark" aria-label="Wolatari Multipurpose Farms home">
          Wolatari
        </Link>
        <button
          ref={menuBtnRef}
          type="button"
          className="m-menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu-overlay"
          onClick={openMenu}
        >
          <span>Menu</span>
          <span className="m-menu-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </header>

      {open && (
        <div
          id="mobile-menu-overlay"
          ref={overlayRef}
          className="m-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="m-menu-overlay-top">
            <Link href="/" className="m-wordmark" onClick={() => closeMenu(false)}>
              Wolatari
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="m-menu-close"
              aria-label="Close menu"
              onClick={() => closeMenu(false)}
            >
              <span>Close</span>
              <X aria-hidden="true" size={22} />
            </button>
          </div>

          <nav className="m-menu-links" aria-label="Mobile navigation">
            {PRIMARY_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className="m-menu-primary-link"
                style={{ animationDelay: `${idx * 50}ms` }}
                onClick={() => closeMenu(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="m-menu-secondary-links">
              {SECONDARY_LINKS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="m-menu-secondary-link"
                  style={{ animationDelay: `${(PRIMARY_LINKS.length + idx) * 50}ms` }}
                  onClick={() => closeMenu(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="m-menu-outlets">
            {outlets.map((outlet) => {
              const waDigits = outlet.whatsappE164.replace(/\D/g, '')
              const waText = encodeURIComponent(
                `Hello, I would like to ask Wolatari ${outlet.name} about availability.`,
              )
              return (
                <div key={outlet.slug} className="m-menu-outlet-row">
                  <div className="m-menu-outlet-meta">
                    <span className="m-menu-outlet-name">{outlet.name}</span>
                    <span className="m-menu-outlet-area">{outlet.area}</span>
                  </div>
                  <div className="m-menu-outlet-actions">
                    <a
                      href={`tel:${outlet.phoneE164}`}
                      className="m-menu-outlet-btn"
                      aria-label={`Call ${outlet.name}`}
                    >
                      <Phone aria-hidden="true" size={18} />
                      <span>Call</span>
                    </a>
                    <a
                      href={`https://wa.me/${waDigits}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="m-menu-outlet-btn m-menu-outlet-wa"
                      aria-label={`WhatsApp ${outlet.name}`}
                    >
                      <MessageCircle aria-hidden="true" size={18} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
