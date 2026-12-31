# ⚛️ React Portfolio Website

A clean, one-page developer portfolio built with **React 19**, **Vite** and **Tailwind CSS v4**. 🚀 It has a hero with a portrait, an about block with stats, a tech-stack grid, project cards, services, a contact form and a footer, all in **dark and light mode** and fully responsive. 📱

<p align="left">
  <img src="https://img.shields.io/badge/React-19-20232A.svg?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 Sections](#-sections)
- [🚀 Getting Started](#-getting-started)
- [✏️ Make It Yours](#️-make-it-yours)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🦸 **Hero section** with name, role, call-to-action buttons, social icons and a tilted portrait card.
- 👤 **About block** with a short bio and experience / project counters.
- 🛠 **Tech-stack grid** with colored [Devicon](https://devicon.dev) logos.
- 💼 **Project cards** with gradient covers, icons and tech tags.
- 🎯 **Services** section ("What I Do").
- 📩 **Contact form** with built-in validation that opens the visitor's email app with the message prefilled (no backend needed).
- 🌙 **Dark / light mode** toggle, dark by default.
- 📱 **Responsive navbar** with a sticky blurred bar and a mobile menu.
- 🧩 **Data-driven components:** nav links, skills, projects, services and contacts are plain arrays, easy to edit.
- ⚡ **Fast:** Vite build, about 64 kB of gzipped JavaScript.

## 📸 Screenshots

### 🌙 Dark mode (default)

| Hero | About |
| :---: | :---: |
| ![Hero](./screenshots/hero.png) | ![About](./screenshots/about.png) |

| Tech stack | Selected work |
| :---: | :---: |
| ![Tech stack](./screenshots/skills.png) | ![Projects](./screenshots/projects.png) |

| What I do | Footer |
| :---: | :---: |
| ![Services](./screenshots/services.png) | ![Footer](./screenshots/footer.png) |

### 📩 Contact form

| Empty | Validation error |
| :---: | :---: |
| ![Contact](./screenshots/contact.png) | ![Validation error](./screenshots/contact-invalid.png) |

| Filled in | After sending |
| :---: | :---: |
| ![Filled in](./screenshots/contact-filled.png) | ![After sending](./screenshots/contact-sent.png) |

### ☀️ Light mode

| Hero | About |
| :---: | :---: |
| ![Hero, light](./screenshots/hero-light.png) | ![About, light](./screenshots/about-light.png) |

| Tech stack | Selected work |
| :---: | :---: |
| ![Tech stack, light](./screenshots/skills-light.png) | ![Projects, light](./screenshots/projects-light.png) |

### 📱 Mobile (390 px)

| Hero | Menu open | Light mode |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-hero.png" alt="Mobile hero" width="240"> | <img src="./screenshots/mobile-menu.png" alt="Mobile menu" width="240"> | <img src="./screenshots/mobile-hero-light.png" alt="Mobile light mode" width="240"> |

| Tech stack | Projects | Contact |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-skills.png" alt="Mobile tech stack" width="240"> | <img src="./screenshots/mobile-projects.png" alt="Mobile projects" width="240"> | <img src="./screenshots/mobile-contact.png" alt="Mobile contact" width="240"> |

### 🖼 Full page

| Dark | Light |
| :---: | :---: |
| <img src="./screenshots/full-dark.png" alt="Full page, dark" width="400"> | <img src="./screenshots/full-light.png" alt="Full page, light" width="400"> |

## 🧭 Sections

| Anchor | Component | What it shows |
| --- | --- | --- |
| `#home` | `Hero.jsx` | Name, role, pitch, CTA buttons, social links, portrait |
| `#about` | `About.jsx` | Bio, years of experience, projects completed |
| `#skills` | `Skills.jsx` | Tech-stack grid |
| `#projects` | `Projects.jsx` | Project cards with tags |
| `#services` | `Services.jsx` | Services offered |
| `#contact` | `Contact.jsx` | Contact details and the contact form |

The navbar links scroll smoothly to each anchor, and `scroll-margin-top` keeps headings clear of the fixed bar.

## 🚀 Getting Started

### ✅ Requirements

- Node.js 20.19+ (or 22.12+) and npm

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/react-portfolio-website.git
cd react-portfolio-website
```

### 2️⃣ Install and run

```bash
npm ci          # install the exact locked dependencies
npm run dev     # start the dev server at http://localhost:5173
```

### 3️⃣ Build for production

```bash
npm run build   # outputs a static site to dist/
npm run preview # serve dist/ locally to check it
```

The `dist/` folder is a plain static site: upload it to any static host (GitHub Pages, Netlify, Vercel, nginx).

## ✏️ Make It Yours

| What | Where |
| --- | --- |
| Email and social links | `src/data/contacts.js` |
| Name, role and pitch | `src/components/Hero.jsx` |
| Bio and counters | `src/components/About.jsx` |
| Skills | the `skills` array in `src/components/Skills.jsx` |
| Projects | the `projects` array in `src/components/Projects.jsx` |
| Services | the `services` array in `src/components/Services.jsx` |
| Photo and logo | `public/images/profile.png`, `public/images/logo.png` |
| Colors and fonts | the `@theme` block in `src/index.css` |
| Page title | `index.html` |

## 🗂 Structure

```
react-portfolio-website/
├── index.html              # Page shell: title, fonts, Font Awesome, Devicon
├── vite.config.js          # Vite + React + Tailwind CSS plugins
├── package.json
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── logo.png        # Navbar and footer logo
│       └── profile.png     # Portrait used in the hero and about blocks
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Page layout and the dark-mode state
│   ├── index.css           # Tailwind import, theme tokens, small helpers
│   ├── data/
│   │   └── contacts.js     # Email and social links
│   └── components/
│       ├── Navbar.jsx      # Sticky navbar, theme toggle, mobile menu
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Services.jsx
│       ├── Contact.jsx     # Contact details + mailto form
│       └── Footer.jsx      # Quick links and contact info
├── screenshots/            # Pictures used in this README
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- ⚛️ **React 19:** function components and hooks (`useState`, `useEffect`).
- ⚡ **Vite 8** with `@vitejs/plugin-react`: dev server and production build.
- 🎨 **Tailwind CSS 4** via `@tailwindcss/vite`, with a class-based `dark` variant and custom theme tokens.
- 🔣 **[Font Awesome 6](https://fontawesome.com)** icons and **[Devicon](https://devicon.dev)** tech logos (CDN).
- 🔤 **[Inter](https://rsms.me/inter/)** font from Google Fonts.

## 🤝 Contributing

Contributions are welcome! 💡 A few ideas:

- 💾 remember the chosen theme in `localStorage` and follow the system preference;
- 🔗 live demo and source links on each project card;
- 🌍 a language switcher;
- ✨ scroll-reveal animations.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Make sure `npm run build` passes.
4. Commit, push and open a pull request.

## 📄 License

[MIT](LICENSE) © 2026 Iqbolshoh Ilhomjonov.

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
