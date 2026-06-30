# SecureNominee — Frontend

Enterprise nominee management platform built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

---

## Folder Structure

```
securenominee/
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root layout (fonts, dark mode)
│   │   ├── page.tsx                     # Redirects → /login
│   │   ├── globals.css                  # Global styles, Material Symbols import
│   │   │
│   │   ├── login/
│   │   │   └── page.tsx                 # Login page (email + password + SSO)
│   │   ├── otp/
│   │   │   └── page.tsx                 # OTP verification (6-digit, timer)
│   │   │
│   │   └── (dashboard)/                 # Route group — shared sidebar + navbar
│   │       ├── layout.tsx               # Dashboard shell (Sidebar + Navbar)
│   │       ├── dashboard/
│   │       │   └── page.tsx             # System overview, charts, stats
│   │       ├── nominees/
│   │       │   └── page.tsx             # Nominees table + Add Nominee modal
│   │       ├── partner-access/
│   │       │   └── page.tsx             # Partners grid + activity log
│   │       └── settings/
│   │           └── page.tsx             # Profile, security, preferences
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx              # Left nav (active highlighting, icons)
│   │   │   └── Navbar.tsx               # Top bar (search, notifications, user)
│   │   ├── dashboard/
│   │   │   ├── StatCard.tsx             # Metric card with icon + badge
│   │   │   └── BarChart.tsx             # Simple SVG-free bar chart
│   │   ├── nominees/
│   │   │   └── AddNomineeModal.tsx      # Full form modal with validation
│   │   └── partners/
│   │       └── AddPartnerModal.tsx      # Authorize partner modal
│   │
│   ├── lib/
│   │   └── mock-data.ts                 # All mock data (nominees, partners, logs)
│   │
│   └── types/
│       └── index.ts                     # TypeScript interfaces for all entities
│
├── tailwind.config.ts                   # Design tokens from Figma
├── tsconfig.json
├── postcss.config.mjs
├── next.config.ts
└── package.json
```

---

## Routes

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Redirects to `/login` |
| `/login` | `app/login/page.tsx` | Email/password login form |
| `/otp` | `app/otp/page.tsx` | 6-digit OTP verification |
| `/dashboard` | `app/(dashboard)/dashboard/page.tsx` | System overview |
| `/nominees` | `app/(dashboard)/nominees/page.tsx` | Nominees list + add |
| `/partner-access` | `app/(dashboard)/partner-access/page.tsx` | Partner management |
| `/settings` | `app/(dashboard)/settings/page.tsx` | Account & security |

---

## Installation

```bash
# 1. Clone / copy the project
cd securenominee

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev

# Open http://localhost:3000
# → auto-redirects to /login
```

**Login flow (mock):**  
Email + Password → click Login → OTP screen → click Verify → Dashboard

---

## Git Commit Plan

```bash
git init
git add .
git commit -m "chore: initialize Next.js 15 project with Tailwind and TypeScript"

git add src/types src/lib
git commit -m "feat: add TypeScript types and mock data"

git add src/components/layout
git commit -m "feat: add Sidebar and Navbar layout components"

git add src/app/login src/app/otp
git commit -m "feat: implement login and OTP verification pages"

git add src/app/\(dashboard\)/layout.tsx src/components/dashboard
git commit -m "feat: add dashboard layout with stat cards and bar chart"

git add src/app/\(dashboard\)/dashboard
git commit -m "feat: implement dashboard overview page"

git add src/components/nominees src/app/\(dashboard\)/nominees
git commit -m "feat: implement nominees list with search, filter, and add modal"

git add src/components/partners src/app/\(dashboard\)/partner-access
git commit -m "feat: implement partner access management page"

git add src/app/\(dashboard\)/settings
git commit -m "feat: implement platform settings page"
```

---

## AWS Amplify Deployment

### Prerequisites
- AWS account + Amplify console access
- GitHub repo with this project pushed

### Steps

**1. Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/securenominee.git
git branch -M main
git push -u origin main
```

**2. Connect to Amplify**
1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click **"New app" → "Host web app"**
3. Select **GitHub** → authorize → pick your repo + `main` branch
4. Amplify auto-detects Next.js — confirm build settings

**3. Build Settings** (Amplify auto-generates, but verify):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

**4. Environment Variables** (Amplify Console → Environment variables):
```
NEXT_PUBLIC_APP_ENV=production
```

**5. Deploy**
Click **"Save and deploy"** — Amplify builds and provides a live HTTPS URL.

**Subsequent deploys:** Every push to `main` auto-deploys via Amplify CI/CD.

---

## Design System

The design tokens from the Figma/Stitch export are preserved in `tailwind.config.ts`:

- **Primary:** `#4f46e5` (Indigo)
- **Background:** `#0B0E14` (True dark)
- **Surface:** `#161B22` (Card background)
- **Border:** `#21262d`
- **Muted text:** `#8B949E`
- **Fonts:** Hanken Grotesk (headings) · Inter (body) · JetBrains Mono (labels/code)
- **Icons:** Google Material Symbols Outlined

---

## Adding Real API Calls

Replace mock data functions in `src/lib/mock-data.ts` with API calls to your Go/Gin backend:

```typescript
// Example: fetch nominees from backend
export async function fetchNominees(): Promise<Nominee[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/nominees`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.json();
}
```

Each page already uses state that can be seeded from these calls via `useEffect`.
