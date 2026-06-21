const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 transition-smooth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-5">
            <a href="#" className="flex items-center gap-2.5 group">
              <img
                src="/images/logo.png"
                alt="Iqbolshoh.dev Logo"
                className="h-10 w-10 rounded-xl object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
                Iqbolshoh<span className="text-blue-400">.dev</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Building modern, fast, and responsive web experiences.
              Transforming ideas into elegant, user-friendly digital solutions.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="#"
                className="flex items-center justify-center h-10 w-10 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-all"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github text-xl"></i>
              </a>
              <a
                href="#"
                className="flex items-center justify-center h-10 w-10 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-blue-400 transition-all"
                aria-label="Telegram"
              >
                <i className="fa-brands fa-telegram text-xl"></i>
              </a>
              <a
                href="#"
                className="flex items-center justify-center h-10 w-10 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-blue-500 transition-all"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in text-xl"></i>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3.5">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer-link text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fa-regular fa-envelope text-blue-400 mt-1"></i>
                <span className="text-slate-400 text-sm">
                  iilhomjonov777@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot text-blue-400 mt-1"></i>
                <span className="text-slate-400 text-sm">
                  Samarqand, Uzbekistan
                </span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-briefcase text-blue-400 mt-1"></i>
                <span className="text-slate-400 text-sm">
                  Available for freelance
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800"></div>

        <div className="py-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Iqbolshoh Ilhomjonov. All rights
            reserved.
          </p>
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            <span>Designed & Built with</span>
            <i className="fa-solid fa-heart text-red-500 animate-pulse text-xs"></i>
            <span>by Iqbolshoh</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
