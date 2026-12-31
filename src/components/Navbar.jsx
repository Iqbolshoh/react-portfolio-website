import { useState } from 'react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed w-full z-50 top-0 left-0 backdrop-blur-lg bg-white/80 dark:bg-slate-900/85 border-b border-slate-200/70 dark:border-slate-700/50 transition-smooth shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2.5 group">
              <img
                src="/images/logo.png"
                alt="Iqbolshoh.dev Logo"
                className="h-10 w-10 rounded-xl object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Iqbolshoh<span className="text-primary">.dev</span>
              </span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-white transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleDarkMode}
              className="ml-3 p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <i className="fa-solid fa-sun w-5 h-5 flex text-yellow-400 text-lg items-center justify-center"></i>
              ) : (
                <i className="fa-solid fa-moon w-5 h-5 flex text-slate-700 text-lg items-center justify-center"></i>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <i className="fa-solid fa-sun w-5 h-5 flex text-yellow-400 text-lg items-center justify-center"></i>
              ) : (
                <i className="fa-solid fa-moon w-5 h-5 flex text-slate-700 text-lg items-center justify-center"></i>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
