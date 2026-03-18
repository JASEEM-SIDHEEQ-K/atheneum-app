# 🏛️ Atheneum — Production-Ready Auth System

A complete authentication system built with React, TypeScript, React Router v6, Context API, Axios, JSON Server, and Tailwind CSS.

---

## 📁 Project Structure

```
src/
├── contexts/
│   ├── AuthContext.tsx       # Auth state, login/register/logout/fetchCurrentUser/checkUsername
│   ├── ThemeContext.tsx      # Dark mode toggle with localStorage persistence
│   └── ToastContext.tsx      # Global toast notification system
├── components/
│   ├── ProtectedRoute.tsx    # Guards dashboard; redirects unauthenticated users to /login
│   ├── AuthLayout.tsx        # Shared layout for login/register pages
│   └── UI.tsx                # DarkModeToggle, PasswordInput, Field, PasswordStrength, Spinner, ProfileSkeleton
├── services/
│   └── authApi.ts            # All Axios API calls (login, register, getUserById, checkUsername, checkEmail, updateUser)
├── pages/
│   ├── LoginPage.tsx         # Login form with real-time validation & demo credentials panel
│   ├── RegisterPage.tsx      # Register form with async username/email uniqueness checking
│   └── DashboardPage.tsx     # Protected profile dashboard with avatar upload & quick actions
├── utils/
│   └── validation.ts         # Pure validators: validateEmail, validatePassword, validateUsername, validateFullName, getPasswordStrength
├── App.tsx                   # BrowserRouter setup with all routes
├── index.tsx                 # React DOM entry point
└── index.css                 # Tailwind + custom design system (fonts, animations, skeleton, toast)

db.json                       # JSON Server database (users collection)
tailwind.config.js            # Custom theme: Playfair Display + DM Sans fonts, ink/ember/sage palette
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start both servers (React + JSON Server)

```bash
npm start
```

This runs:
- **React app** → http://localhost:3000
- **JSON Server API** → http://localhost:3001

### 3. Or run them separately

```bash
# Terminal 1 — API server
npm run server

# Terminal 2 — React app
npm run client
```

---

## 🔐 Authentication Flow

| Step | Action |
|------|--------|
| Register | POST `/users` → store `user.id` in localStorage |
| Login | GET `/users?email=...` → verify password → store `user.id` |
| Protected access | Check `localStorage` → fetch user by ID |
| Logout | Remove `user.id` from localStorage → redirect to `/login` |
| Refresh | Read `user.id` → `GET /users/:id` → restore session |

---

## 📡 API Endpoints (JSON Server on :3001)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/users` | Register new user |
| `GET` | `/users?email=<email>` | Login lookup |
| `GET` | `/users/:id` | Fetch profile by ID |
| `GET` | `/users?username=<username>` | Check username uniqueness |
| `GET` | `/users?email=<email>` | Check email uniqueness |
| `PATCH` | `/users/:id` | Update user (avatar, etc.) |

---

## ✅ Features Checklist

### Authentication
- [x] Register with full validation
- [x] Login with credential verification
- [x] Logout clears localStorage
- [x] Page refresh restores session (via localStorage user.id)
- [x] Protected routes block unauthenticated users
- [x] Redirect after login to originally requested page

### Forms & Validation
- [x] Real-time field validation (red/green borders + messages)
- [x] Username uniqueness check (debounced, async)
- [x] Email uniqueness check (debounced, async)
- [x] Password show/hide toggle
- [x] Password strength indicator (5-level)
- [x] "Remember me" checkbox
- [x] "Forgot password" simulation (toast)
- [x] Loading spinner during submission
- [x] All fields validated on submit

### Dashboard
- [x] User profile card with avatar
- [x] Conic gradient avatar ring
- [x] Profile picture upload (FileReader → base64 → PATCH)
- [x] Account info rows (name, username, email, joined date)
- [x] Member stats (ID, days as member)
- [x] Email verification badge
- [x] Quick action buttons
- [x] Logout button (with loading state)
- [x] Loading skeleton while fetching

### UI / UX
- [x] Dark mode toggle (persisted in localStorage)
- [x] Toast notifications (success / error / info, auto-dismiss)
- [x] Loading skeletons on dashboard
- [x] Animated page entries (fade-up)
- [x] Mobile responsive layout
- [x] Grain texture overlay
- [x] Demo credentials panel on login page
- [x] Custom fonts: Playfair Display + DM Sans + JetBrains Mono

---

## 🎨 Design System

**Palette:**
- `ink` — warm brown neutrals (backgrounds, text, borders)
- `ember` — terracotta red (`#c9430a`) — errors, destructive actions
- `sage` — forest green (`#4a7c59`) — success states, verified badges
- `cream` / `parchment` — warm off-whites

**Typography:**
- Display: `Playfair Display` (headings, titles)
- Body: `DM Sans` (UI text, labels)
- Mono: `JetBrains Mono` (usernames, metadata, code)

---

## 🧪 Demo Accounts

| Email | Password | Username |
|-------|----------|----------|
| john@example.com | password123 | john_doe |
| jane@example.com | secret456 | jane_smith |

> These are pre-seeded in `db.json`. Passwords stored in plain text for demo purposes — use bcrypt in production.

---

## ⚠️ Production Notes

- Hash passwords with `bcrypt` before storing
- Use JWT tokens instead of raw user IDs in localStorage
- Add HTTPS and CORS restrictions on your API
- Replace JSON Server with a real database (PostgreSQL, MongoDB, etc.)
- Add rate limiting on auth endpoints
- Implement real email verification flow
