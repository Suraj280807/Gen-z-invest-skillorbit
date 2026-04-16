# 🚀 GenZ Mutual Fund Adviser

> **Your daily market alpha. No boomer jargon.**

[![Next.js](https://img.shields.io/badge/Next.js-14.0+-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.0+-blue?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An immersive, gamified web platform dedicated to educating GenZ about finance, investments, and mutual funds without the standard "boomer" terminology. Designed with a dark mode, glassmorphism aesthetic, dynamic animations, and interactive learning mechanisms.

---

## 🌟 Key Features

*   **📱 Modern UI/UX:** Stunning "Dark Mode" native design with neon accents and 3D floating layouts.
*   **📚 Learn & Earn:** Flashcards-style education and deeply immersive "Topic Modules", gamifying financial literacy.
*   **📊 Market Dashboard:** Real-time data integrations mapping the Nifty 50, Sensex, and more.
*   **🥊 Brand Wars:** Interactive battles comparing rival public companies side-by-side to learn fundamental analysis principles.
*   **📰 Daily Alpha:** Continuously refreshing news feed built entirely with a GenZ lens—skipping the filler. 

## 🛠️ Tech Stack

*   **Framework:** Next.js 14+ (App Router)
*   **Language:** Native TypeScript
*   **Styling:** Tailwind CSS (with bespoke `@theme` root variables) & Framer Motion
*   **Icons:** Lucide React
*   **State Management:** React Context API

---

## ⚡ Getting Started

Clone this repository and spin it up locally to join the revolution.

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/GenZInvest.git
   cd GenZInvest
   ```

2. **Install Dependencies**
   We recommend using `npm` or `bun` for fast installations:
   ```bash
   npm install
   ```

3. **Set Up the Environment**
   Copy the example environment securely.
   ```bash
   cp .env.example .env.local
   ```
   *(Fill in your API Keys inside `.env.local`)*

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   
   🎉 App covers `http://localhost:3000` on your network.

---

## 📂 Project Structure

```bash
📦 GenZInvest
├── 📂 app/          # Next.js App Router (pages & server layouts)
├── 📂 components/   # Isolated, reusable React UI components
├── 📂 context/      # Global state handlers (Theme/Auth)
├── 📂 lib/          # Helper utilities, fetchers & News APIs
├── 📂 public/       # Static assets, 3D Models & Media
└── 📜 tailwind.cfg  # Global stylesheets & neon logic
```

## 🤝 Contributing

We love pull requests! If you want to refine components, enhance API implementations, or fix bugs, please read our [Contributing Guidelines](CONTRIBUTING.md).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Built with ❤️ for the future wave of investors.*
