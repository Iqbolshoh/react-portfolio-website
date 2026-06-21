export default function Hero() {
  return (
    <section
      id="home"
      className="pt-28 pb-16 md:pt-40 md:pb-28 flex items-center min-h-screen relative overflow-hidden"
    >
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-100/50 dark:bg-blue-900/20 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-6">
            <div>
              <span className="inline-block px-4 py-1.5 bg-blue-50 dark:bg-blue-900/40 text-primary dark:text-blue-300 text-sm font-medium rounded-full mb-4 tracking-wide">
                Available for projects
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white">
                Iqbolshoh <br />
                <span className="text-gradient">Ilhomjonov</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mt-2 text-slate-600 dark:text-slate-400">
                Frontend Developer & UI Engineer
              </h2>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Crafting pixel-perfect, accessible, and high-performance web
              experiences. I turn complex ideas into clean, scalable interfaces.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#projects"
                className="px-6 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl shadow-lg shadow-slate-900/20 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#"
                className="px-6 py-3.5 border-2 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-semibold rounded-xl hover:border-slate-900 dark:hover:border-white transition-all"
              >
                Download CV
              </a>
            </div>
            <div className="flex items-center space-x-5 pt-6">
              <a
                href="#"
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github text-2xl"></i>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-blue-500 transition-colors"
                aria-label="Telegram"
              >
                <i className="fa-brands fa-telegram text-2xl"></i>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin text-2xl"></i>
              </a>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden border-2 border-white/40 dark:border-slate-700 shadow-2xl hero-glow rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="/images/profile.png"
                alt="Iqbolshoh portrait"
                className="w-full h-full object-cover bg-slate-200 dark:bg-slate-700"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 md:left-8 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-700 backdrop-blur-md">
              <div className="flex items-center space-x-3">
                <i className="fa-solid fa-bolt text-yellow-400 text-2xl"></i>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    4+ years exp.
                  </p>
                  <p className="text-slate-900 dark:text-white font-bold">
                    React Specialist
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
