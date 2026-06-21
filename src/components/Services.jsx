const services = [
  {
    icon: 'fa-solid fa-pen-nib text-blue-500',
    title: 'UI/UX Design',
    description: 'Figma prototypes, design systems, and user flows.',
  },
  {
    icon: 'fa-solid fa-laptop-code text-indigo-500',
    title: 'Frontend Dev',
    description: 'Responsive React apps with clean architecture.',
  },
  {
    icon: 'fa-solid fa-rocket text-purple-500',
    title: 'Performance',
    description: 'Optimization, SEO, and accessibility audits.',
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900 transition-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            What I Do
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 mb-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(service => (
            <div
              key={service.title}
              className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-soft text-center border border-transparent hover:border-blue-300 dark:hover:border-blue-500/30 transition-all"
            >
              <i className={`${service.icon} text-5xl mb-4`}></i>
              <h3 className="text-xl font-semibold mt-2 text-slate-900 dark:text-white">
                {service.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
