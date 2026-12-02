# Nitesh Kumar — Personal Portfolio

Personal portfolio website for **Nitesh Kumar** (1st Year B.Tech CSE — AI & ML student at Newton School of Technology × ADYPU, Pune).

**Live Site:** [portfolio-kappa-rosy-svalg3fhns.vercel.app](https://portfolio-kappa-rosy-svalg3fhns.vercel.app/)

---

## Features

- **Multi-Room Visual Experience:** Distinct themed sections with smooth scrolling (**Lenis**) and scroll-driven animations (**GSAP ScrollTrigger**).
- **Gemini AI Chatbot (`/api/chat`):** Multilingual AI assistant powered by Google Gemini (`gemini-3.5-flash-lite`) via a Vercel serverless function, grounded in portfolio knowledge ([api/knowledge.js](api/knowledge.js)) with an automatic rule-based fallback in [script.js](script.js).
- **Interactive Zsh CLI:** Built-in terminal experience for exploring skills, projects, and commands.
- **Project Detail Pages:** Dedicated pages for featured builds:
  - [futurix.html](futurix.html) — Futurix AI Career Simulator
  - [perplexity.html](perplexity.html) — Perplexity Explorer ([Live](https://perplexity-cops8.vercel.app/))
  - [portfolio.html](portfolio.html) — Portfolio Architecture
  - [python-scripts.html](python-scripts.html) — Python-Scripts Verification Suite
- **Booking & Direct Messaging:** Instant 15-minute appointment booking and direct contact form powered by FormSubmit.
- **Credential Flashcards:** Certificates and achievements showcase.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Animations:** GSAP, ScrollTrigger, Lenis
- **Backend (Serverless):** Node.js Vercel Function (`POST /api/chat`)
- **AI Model:** Google Gemini API (`gemini-3.5-flash-lite`, configurable via `GEMINI_MODEL`)
- **Hosting:** Vercel

---

## Project Structure

```text
portfolio/
├── api/
│   ├── chat.js             # Vercel serverless function (POST /api/chat)
│   └── knowledge.js        # Portfolio facts & context for the AI assistant
├── assets/                 # Images, icons, and media assets
├── index.html              # Main portfolio page
├── style.css               # Styles & room themes
├── script.js               # Interactive UI, CLI, animations & chatbot client
├── futurix.html            # Project details: Futurix
├── perplexity.html         # Project details: Perplexity Explorer
├── portfolio.html          # Project details: Portfolio
├── python-scripts.html     # Project details: Python-Scripts Verification Suite
├── package.json            # Project metadata
└── .gitignore              # Ignores .env, .env.local, .vercel, node_modules
```

---

## Local Setup

> **Note:** Use `vercel dev` instead of VS Code Live Server so that the `/api/chat` serverless endpoint runs locally.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nitteshx/Portfolio.git
   cd Portfolio
   ```

2. **Create a `.env` file in the project root:**
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
   *(Optional)* Set `GEMINI_MODEL` in `.env` if you want to override the default `gemini-3.5-flash-lite`.

3. **Install Vercel CLI (if not installed) and start the dev server:**
   ```bash
   npm i -g vercel
   vercel login
   vercel dev --listen 3000
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment (Vercel)

1. Import the repository into [Vercel](https://vercel.com/).
2. Go to **Project Settings → Environment Variables** and add:
   - `GEMINI_API_KEY` = your Google Gemini API key
3. Deploy — Vercel automatically serves the static site and mounts `api/chat.js` at `/api/chat`.

---

## Contact

- **Email:** niteshh.kumar@icloud.com
- **GitHub:** [github.com/nitteshx](https://github.com/nitteshx)
- **LinkedIn:** [linkedin.com/in/nitesh-kumar-7b1071380](https://www.linkedin.com/in/nitesh-kumar-7b1071380/)
