# Lumi Creatives

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

---

## ✨ Overview

**Lumi Creatives** builds premium, high‑performance spreadsheet automations and digital workflows. We turn hours of manual report collation into single‑click, instant operations. Our platform offers a sleek UI built with **Next.js 16**, **React 19**, and **TailwindCSS**, featuring:

- A **ROI Calculator** that demonstrates potential time‑and‑cost savings.
- A **Code Showcase** with real‑world automation snippets.
- Seamless **auth** powered by **NextAuth** for client portals and dashboards.
- Fully responsive, glass‑morphic design with vibrant gradients and subtle micro‑animations.

> **Live demo:** `npm run dev` → <http://localhost:3000>

---

## 🎯 Key Features

| Feature | Description |
|---|---|
| **Sticky Header** | Quick navigation to Services, Calculator, Code Showcase, and Dashboard. |
| **Hero Section** | Eye‑catching gradient glow, animated graphic, and clear call‑to‑actions. |
| **Services Grid** | Showcases VBA, Power Automate, and Python automation options. |
| **ROI Calculator** | Interactive component (`src/components/Calculator.tsx`) that lets users input parameters and see savings. |
| **Code Showcase** | Toggleable code snippets (`src/components/CodeShowcase.tsx`) demonstrating quality automation scripts. |
| **Dashboard** | Protected route for authenticated users (`/dashboard`). |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router) 
- **Language:** TypeScript
- **UI:** TailwindCSS 4 + custom CSS modules
- **Authentication:** NextAuth v5 (beta)
- **Styling:** CSS Modules with glassmorphism & gradient effects
- **Deployment:** Vercel (one‑click) – see **Deploy** section below.

---

## 📸 Screenshots

*(Add screenshots in the `public/` folder and reference them here)*

![Hero Section](./public/hero-graphic.png)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **npm** (or **yarn**, **pnpm**, **bun**) – any of the following will work.

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/lumi-creatives.git
cd lumi-creatives

# Install dependencies
npm install   # or `yarn`, `pnpm install`
```

### Development

```bash
npm run dev   # starts the dev server at http://localhost:3000
```

### Production Build

```bash
npm run build   # creates an optimized production build
npm start       # serves the built app
```

---

## 🔐 Authentication Setup

The project uses **NextAuth**. To enable sign‑in/out:

1. Create a `.env.local` file based on `.env.example` (add your OAuth provider keys).
2. Run the dev server; the **Client Portal** button will redirect to `/api/auth/signin`.

> **Note:** The repo includes a placeholder auth route (`src/app/api/auth/[...nextauth]/route.ts`). Replace with your actual provider configuration.

---

## 📦 Deployment on Vercel (One‑Click)

Deploying is effortless with Vercel:

1. Click the **Deploy** button below.
2. Connect your GitHub repository.
3. Set any required environment variables (e.g., `NEXTAUTH_SECRET`, OAuth keys).
4. Vercel builds and hosts the app automatically.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/lumi-creatives)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome-feature`).
3. Commit your changes with clear messages.
4. Open a Pull Request.
5. Ensure lint passes: `npm run lint`.

---

## 📜 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- **Vercel** for the hosting platform.
- **Next.js** team for the powerful React framework.
- **TailwindCSS** community for utility‑first styling.

---

*Built with love by the Lumi Creatives team.*

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
