import { useState } from 'react'
import { EMAIL } from '../data/contacts'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSent(false)
  }

  // There is no backend: the message is handed to the visitor's email app.
  const handleSubmit = e => {
    e.preventDefault()
    const subject = `Portfolio message from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n${form.name.trim()} <${form.email.trim()}>`
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white dark:bg-slate-800/40 transition-smooth border-t border-slate-200 dark:border-slate-700/60"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Let's connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 mb-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6 text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-4">
              <i className="fa-regular fa-envelope text-blue-500 text-2xl w-8 text-center"></i>
              <a href={`mailto:${EMAIL}`} className="hover:text-blue-500 transition-colors">
                {EMAIL}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-location-dot text-red-500 text-2xl w-8 text-center"></i>
              <span>Samarqand, Uzbekistan</span>
            </div>
            <div className="flex items-center gap-4">
              <i className="fa-brands fa-github text-slate-800 dark:text-slate-200 text-2xl w-8 text-center"></i>
              <a
                href="https://github.com/iqbolshoh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
              >
                GitHub: iqbolshoh
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-800 dark:text-slate-200"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              required
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-800 dark:text-slate-200"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              placeholder="Tell me about your project"
              required
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-800 dark:text-slate-200"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl hover:bg-slate-800 dark:hover:bg-gray-100 transition shadow-md"
            >
              Send Message
            </button>
            {sent && (
              <p role="status" className="text-sm text-emerald-600 dark:text-emerald-400">
                Your email app should open with the message ready. Press Send there to deliver it.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
