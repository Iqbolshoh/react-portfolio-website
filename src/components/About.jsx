export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white dark:bg-slate-800/40 transition-smooth border-t border-slate-200 dark:border-slate-700/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 mb-6 rounded-full"></div>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Design-focused frontend engineer based in Uzbekistan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center">
            <div className="w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-800 p-2 shadow-xl">
              <img
                src="/images/profile.png"
                alt="About Iqbolshoh"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Turning vision into reality
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I'm Iqbolshoh, a frontend developer with deep expertise in React
              ecosystem and modern CSS. I build products that are not only
              visually stunning but also performant and maintainable.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Collaborated with startups to deliver seamless user interfaces,
              design systems, and interactive dashboards.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl">
                <span className="text-3xl font-bold text-primary">4+</span>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Years Experience
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl">
                <span className="text-3xl font-bold text-primary">30+</span>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Projects Completed
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="inline-block mt-4 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium rounded-xl hover:bg-slate-800 dark:hover:bg-gray-100 transition shadow-md"
            >
              Let's collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
