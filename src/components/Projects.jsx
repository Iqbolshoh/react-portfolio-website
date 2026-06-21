const projects = [
  {
    icon: 'fa-solid fa-chart-column',
    gradient: 'from-blue-500 to-indigo-600',
    title: 'Admin Dashboard',
    description: 'React, Tailwind, Recharts. Analytics panel.',
    tags: [
      { label: 'React', color: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' },
      { label: 'Tailwind', color: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' },
    ],
  },
  {
    icon: 'fa-solid fa-cart-shopping',
    gradient: 'from-purple-500 to-pink-500',
    title: 'E-Commerce Store',
    description: 'Next.js, Stripe, modern checkout flow.',
    tags: [
      { label: 'Next.js', color: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300' },
      { label: 'Stripe', color: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300' },
    ],
  },
  {
    icon: 'fa-solid fa-mobile-screen',
    gradient: 'from-emerald-500 to-teal-500',
    title: 'Social Media App',
    description: 'Real-time chat, profiles, mobile-first.',
    tags: [
      { label: 'Firebase', color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' },
      { label: 'React', color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' },
    ],
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-white dark:bg-slate-800/40 transition-smooth border-t border-slate-200 dark:border-slate-700/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Selected Work
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 mb-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map(project => (
            <div
              key={project.title}
              className="bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden shadow-soft border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white`}
              >
                <i
                  className={`${project.icon} text-6xl transform group-hover:scale-110 transition-transform`}
                ></i>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {project.description}
                </p>
                <div className="flex gap-2 mt-4">
                  {project.tags.map(tag => (
                    <span
                      key={tag.label}
                      className={`text-xs ${tag.color} px-3 py-1 rounded-full`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
