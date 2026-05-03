# 🛍️ Cloth Store Template

A **production-ready, full-stack fashion e-commerce template** built with React, TypeScript, TailwindCSS, and an Express.js + MongoDB backend. Designed to be rebrandable in under 10 minutes.

---

## ✨ Features

- **Modern UI** — Glassmorphic navbar, full-screen video hero, smooth framer-motion animations
- **Full Auth Flow** — Register, Login, JWT-protected profile, Admin panel
- **Enquiry System** — Contact/enquiry form with admin management dashboard
- **Category System** — Dynamic Men / Women / Kids product categories from file-based assets
- **Admin Dashboard** — Manage users & enquiries with paginated tables and secure profile-password protection
- **Lazy Loading** — Non-critical pages loaded on demand for faster initial load
- **Theme System** — Single config file for colors, fonts, and brand identity
- **Fully Responsive** — Mobile-first with animated full-screen mobile menu
- **Dark Mode Ready** — All components support `dark:` variants

---

## 🗂️ Project Structure

```
Urban-Grand-Production/
├── src/
│   ├── assets/            # Static images and video
│   ├── components/        # Reusable UI components
│   │   ├── admin/         # Admin dashboard panels
│   │   ├── explore/       # Product explore components
│   │   └── ui/            # Shadcn/Radix base components
│   ├── config/
│   │   ├── app.config.ts  # ← REBRAND HERE: all brand strings & contact info
│   │   └── theme.config.ts # ← REBRAND HERE: colors, navbar/footer bg
│   ├── contexts/          # AuthContext (JWT session management)
│   ├── data/              # Static data: categories, collections, about content
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # API client (fetch wrapper)
│   └── pages/             # Route-level page components
└── server/
    ├── config/            # MongoDB connection
    ├── controllers/       # Route handlers
    ├── middleware/        # JWT auth, rate limiter
    ├── models/            # Mongoose schemas (User, Enquiry)
    ├── routes/            # Express routers
    ├── utils/             # Shared utilities
    ├── validators/        # Request validation
    └── server.js          # Entry point
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or [Atlas](https://www.mongodb.com/atlas))

### 1. Clone & Install

```bash
# Clone the repo
git clone <your-repo-url>
cd Urban-Grand-Production

# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..
```

### 2. Configure Environment

**Frontend** — create `.env.local` in the root:
```bash
cp .env.example .env.local
```

**Backend** — create `.env` inside `/server`:
```bash
cp server/.env.example server/.env
# Then edit server/.env and fill in MONGO_URI, JWT_SECRET, etc.
```

### 3. Run Development Servers

```bash
# Start frontend (http://localhost:8080)
npm run dev

# In a second terminal — start backend (http://localhost:5000)
cd server && npm start
```

---

## 🔐 Environment Variables

### Frontend (`/.env.local`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |
| `VITE_APP_NAME` | `Your Store` | App name shown in UI |
| `VITE_APP_TAGLINE` | `Premium Fashion Label` | Tagline shown in footer |

### Backend (`/server/.env`)

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Long random string for JWT signing |
| `PORT` | ❌ (5000) | Server port |
| `NODE_ENV` | ❌ (development) | `development` or `production` |
| `CLIENT_URL` | ❌ | Comma-separated allowed CORS origins |
| `ADMIN_EMAIL` | ❌ (admin@yourstore.com) | Default admin seed email |
| `ADMIN_PASSWORD` | ❌ (admin123) | Default admin seed password |
| `JWT_EXPIRES_IN` | ❌ (7d) | JWT token lifetime |

---

## 🎨 How to Rebrand (< 10 Minutes)

### 1. Update Brand Identity
Edit **`src/config/app.config.ts`**:
```ts
export const APP_CONFIG = {
  name: "My Brand",          // ← shown in navbar, footer, browser tab
  tagline: "Style Redefined",
  companyLegalName: "My Company Ltd.",
  foundedYear: "2020",
  contact: {
    email: "hello@mybrand.com",
    phones: ["+1 800 000 0000"],
    address: "456 Fashion Ave, New York, NY 10001",
  },
  social: {
    linkedin: "https://linkedin.com/company/mybrand",
    facebook: "https://facebook.com/mybrand",
    instagram: "https://instagram.com/mybrand",
  },
  hero: {
    headline: "Style That Speaks,",
    subheadline: "Quality That Lasts",
  },
  // ...
};
```

### 2. Update Brand Colors
Edit **`src/config/theme.config.ts`**:
```ts
export const THEME = {
  accentHsl: "210 80% 50%", // ← change to your brand color (HSL)
  navbarBg: "#1a1a2e",
  footerBg: "#1a1a2e",
};
```

Also update `--corp-gold` in `src/index.css`:
```css
--corp-gold: 210 80% 50%;   /* ← match accentHsl above */
```

### 3. Replace Logo
Swap out `src/assets/logos/logo.png` with your logo file (57×57px recommended).

### 4. Replace Hero Video
Swap out `src/assets/video/hero_video.mp4`.

### 5. Add Product Images
Place images in `src/assets/{gender}/{category}_{subcategory}.jpg` (e.g., `src/assets/men/jacket_bomber.jpg`). The system auto-discovers them.

### 6. Update Navigation Items
Edit the `centerMenuItems` array in **`src/components/Navbar.tsx`**.

### 7. Update Footer Links
Edit the `companyLinks` array in **`src/components/Footer.tsx`**.

### 8. Update Admin Credentials
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `server/.env` before your first deploy.

---

## 🛣️ Routes

| Route | Page | Auth |
|---|---|---|
| `/` | Home | Public |
| `/about` | About Us | Public |
| `/about/category/:section` | About Category | Public |
| `/services` | Our Services | Public |
| `/privacy` | Privacy Policy | Public |
| `/terms` | Terms of Use | Public |
| `/faq` | FAQ | Public |
| `/map` | Contact / Map | Public |
| `/explore/:gender` | Product Explorer | Public |
| `/category/:gender/:subcategory` | Category Page | Public |
| `/login` | Login | Guest only |
| `/register` | Register | Guest only |
| `/profile` | User Profile | 🔒 Auth |
| `/admin-login` | Admin Login | Guest only |
| `/admin` | Admin Dashboard | 🔒 Admin |

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | — | Register new user |
| `POST` | `/api/auth/login` | — | Login, returns JWT |
| `GET` | `/api/auth/profile` | JWT | Get current user |
| `PUT` | `/api/user/profile` | JWT | Update own profile |
| `POST` | `/api/enquiry` | JWT | Submit enquiry |
| `GET` | `/api/enquiry` | Admin | List all enquiries |
| `DELETE` | `/api/enquiry/:id` | Admin + ProfilePwd | Delete enquiry |
| `GET` | `/api/user/all` | Admin | List all users |
| `PUT` | `/api/user/:id` | Admin + ProfilePwd | Update user |
| `DELETE` | `/api/user/:id` | Admin + ProfilePwd | Delete user |
| `GET` | `/api/health` | — | Health check |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite 5 |
| **Styling** | TailwindCSS 3, Shadcn/UI, Radix UI |
| **Animation** | Framer Motion |
| **State/Data** | TanStack Query, React Context |
| **Forms** | React Hook Form + Zod |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT (jsonwebtoken) + bcryptjs |
| **Security** | helmet, express-rate-limit, cors |

---

## 📄 License

MIT — free to use, modify, and distribute.
