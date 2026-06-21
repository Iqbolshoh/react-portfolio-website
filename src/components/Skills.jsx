const skills = [
  { icon: 'devicon-react-original colored', name: 'React' },
  { icon: 'devicon-tailwindcss-original colored', name: 'Tailwind CSS' },
  { icon: 'devicon-javascript-plain colored', name: 'JavaScript' },
  { icon: 'devicon-typescript-plain colored', name: 'TypeScript' },
  { icon: 'devicon-nextjs-plain text-slate-900 dark:text-white', name: 'Next.js' },
  { icon: 'devicon-github-original text-slate-900 dark:text-white', name: 'Git & GitHub' },
  { icon: 'devicon-figma-plain colored', name: 'Figma' },
  { icon: 'devicon-html5-plain colored', name: 'HTML5/CSS3' },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900 transition-smooth"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 mb-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          {skills.map(skill => (
            <div
              key={skill.name}
              className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-soft border border-transparent hover:border-blue-200 dark:hover:border-blue-500/30 transition-all"
            >
              <i className={`${skill.icon} text-5xl`}></i>
              <h3 className="font-semibold mt-3 text-slate-800 dark:text-white">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
