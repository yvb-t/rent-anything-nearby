# 🤝 RentNearby — Hyperlocal Peer-to-Peer Rental Marketplace

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/API-Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

RentNearby is a full-stack, community-centric peer-to-peer (P2P) rental marketplace platform that empowers individuals to list, discover, and securely rent everyday items from neighbors within their local vicinity—reducing unnecessary consumer waste and encouraging a sustainable sharing economy.

---

## 🌐 Live Showcase & Hosting

- **Vercel Production:** https://rent-anything-nearby-yuvi789s-projects.vercel.app
- **GitHub Pages:** https://yvb-t.github.io/rent-anything-nearby/
- **Static Landing Page Source:** [`docs/index.html`](./docs/index.html)

---

## 🌟 Key Features

- **📦 Diverse Item Catalog**: Browse and list items across multiple categories (Power Tools, Outdoor & Camping Gear, Audio/Visual Electronics, Home Appliances, Party Equipment).
- **📍 Location-Based Discovery**: Radius-based search to identify available rental listings in immediate neighborhoods.
- **📅 Flexible Rental Booking Engine**: Date-range scheduling with automated total pricing, daily security deposit calculations, and status confirmations.
- **🛡️ Community Trust & Safety**: User profile verification, transparent rental terms, and borrower review mechanisms.
- **⚡ Full-Stack Developer Workflow**: Unified monorepo architecture with concurrent client-server hot reloading (`concurrently`).

---

## 🏗️ Architecture & Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Responsive CSS Grid / Flexbox |
| **Backend API** | Node.js, Express RESTful API |
| **Data Layer** | Document/JSON local data stores with schema sanitization |
| **Static Showcase** | Zero-build landing page in `docs/index.html` (GitHub Pages & Vercel) |
| **Tooling** | Concurrently, Nodemon, Cross-platform build scripts |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yvb-t/rent-anything-nearby.git
   cd rent-anything-nearby
   ```

2. **Install root dependencies:**
   ```bash
   npm install
   ```

3. **Install client and server dependencies:**
   ```bash
   npm --prefix frontend install
   npm --prefix backend install
   ```

4. **Run frontend and backend simultaneously:**
   ```bash
   npm run dev
   ```
   - **Frontend App:** [http://localhost:5173](http://localhost:5173)
   - **Backend API:** [http://localhost:5000](http://localhost:5000)

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**D Yuva Raja**
- GitHub: [@yvb-t](https://github.com/yvb-t)