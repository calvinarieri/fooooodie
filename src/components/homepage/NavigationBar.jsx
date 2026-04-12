import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAppContext } from '../../context/useAppContext'

export default function NavigationBar() {
  const { isLoggedIn, login, logout } = useAppContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleLogin() {
    login()
    setIsMenuOpen(false)
  }

  function handleLogout() {
    logout()
    setIsMenuOpen(false)
  }

  const navItemClass = ({ isActive }) =>
    `rounded-full px-3 py-1.5 text-sm font-semibold transition ${
      isActive
        ? 'bg-emerald-700 text-white'
        : 'text-emerald-800 hover:bg-emerald-700 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-600 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4" aria-label="Main navigation">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-3xl font-extrabold tracking-tight text-emerald-800 md:text-4xl"
          aria-label="biteflux home"
        >
          biteflux
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-emerald-600 md:h-7 md:w-7" fill="currentColor" aria-hidden="true">
            <path d="M20 4c-8.6.2-13.6 4.7-15.6 11.5c-1.3 4.4 1.7 5.9 4.8 4.4c5.8-2.7 9.2-8.6 10.8-15.9ZM6.8 20.6c.3-2.4 1.5-5.8 4.5-8.6l1.4 1.5c-2.5 2.3-3.5 5.1-3.8 7.4l-2.1-.3Z" />
          </svg>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navItemClass} end>
            Home
          </NavLink>
          <a href="/#recipes" className="rounded-full px-3 py-1.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-700 hover:text-white">
            Recipes
          </a>
          <NavLink to="/how-it-works" className={navItemClass}>
            How It Works
          </NavLink>
          {isLoggedIn ? (
            <NavLink to="/weekly-timetable" className={navItemClass}>
              Weekly Timetable
            </NavLink>
          ) : null}
          <NavLink to="/contact" className={navItemClass}>
            Contact
          </NavLink>
        </div>

        <div className="ml-4 flex items-center gap-3" ref={menuRef}>
          {!isLoggedIn ? (
            <>
              <Link
                to="/#recipes"
                className="rounded-full border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-700 hover:text-white"
              >
                Get Started
              </Link>
              <button
                type="button"
                onClick={handleLogin}
                className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Log In
              </button>
            </>
          ) : (
            <>
              
              <Link
                to="/cart"
                aria-label="Open cart"
                title="Cart"
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-emerald-700 bg-white text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L22 7H7" />
                  <circle cx="10" cy="20" r="1.6" fill="currentColor" stroke="none" />
                  <circle cx="18" cy="20" r="1.6" fill="currentColor" stroke="none" />
                </svg>
              </Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-emerald-700 bg-emerald-600 text-white transition hover:bg-emerald-700"
                aria-label="Open profile menu"
                aria-expanded={isMenuOpen}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 12a5 5 0 1 0-5-5a5 5 0 0 0 5 5Zm0 2c-4.2 0-8 2.1-8 5v1h16v-1c0-2.9-3.8-5-8-5Z" />
                </svg>
              </button>
                <span className="hidden text-sm font-semibold text-emerald-800 sm:inline">Hi, Arieri</span>
              {isMenuOpen ? (
                <div className="absolute right-6 top-16 min-w-48 rounded-2xl border border-emerald-700 bg-white p-2 shadow-xl">
                  <Link
                    to="/profile"
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-emerald-800 transition hover:bg-emerald-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Update Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-orange-600 transition hover:bg-orange-100"
                  >
                    Logout
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
