# PopX App

A pixel-perfect mobile UI built with React + Vite + React Router DOM.

## Project Structure

```
popx/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── global.css
    ├── components/
    │   ├── Button/
    │   │   ├── Button.jsx
    │   │   └── Button.css
    │   ├── InputField/
    │   │   ├── InputField.jsx
    │   │   └── InputField.css
    │   ├── RadioGroup/
    │   │   ├── RadioGroup.jsx
    │   │   └── RadioGroup.css
    │   └── ProfileHeader/
    │       ├── ProfileHeader.jsx
    │       └── ProfileHeader.css
    └── pages/
        ├── Welcome/
        │   ├── Welcome.jsx
        │   └── Welcome.css
        ├── Login/
        │   ├── Login.jsx
        │   └── Login.css
        ├── Register/
        │   ├── Register.jsx
        │   └── Register.css
        └── Account/
            ├── Account.jsx
            └── Account.css
```

## Routes

| Path        | Page             |
|-------------|------------------|
| `/`         | Welcome Page     |
| `/login`    | Login Page       |
| `/register` | Register Page    |
| `/account`  | Account Settings |

---

## Run Locally

### Prerequisites
- Node.js 18+ installed
- npm 9+

### Steps

```bash
# 1. Unzip and enter the folder
cd popx

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## Deploy on Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Inside the project folder
vercel

# Follow the prompts:
# - Set up and deploy → Yes
# - Which scope → select your account
# - Link to existing project → No
# - Project name → popx-app (or any name)
# - In which directory is your code? → ./
# - Override build settings → No

# For production deployment
vercel --prod
```

### Option B — Vercel Dashboard (drag & drop)

1. Run `npm run build` locally — this creates a `dist/` folder
2. Go to https://vercel.com/new
3. Click **"Import Git Repository"** or drag-drop your project folder
4. Vercel auto-detects Vite → Framework: **Vite**
5. Build command: `vite build`
6. Output directory: `dist`
7. Click **Deploy**

### Option C — GitHub Integration

1. Push your code to a GitHub repository
2. Go to https://vercel.com/new
3. Click **"Import Git Repository"** → select your repo
4. Vercel auto-configures everything for Vite
5. Click **Deploy**

> Every push to `main` auto-deploys via GitHub integration.

---

## Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool & dev server
- **React Router DOM 6** — Client-side routing
- **Plain CSS** — Modular per-component CSS files
- **Functional components only** — No class components

## Design Tokens (CSS Variables)

| Variable                  | Value     | Usage                    |
|---------------------------|-----------|--------------------------|
| `--color-primary`         | `#6c2bd9` | Buttons, labels, radio   |
| `--color-primary-light`   | `#ede9fb` | Secondary button bg      |
| `--color-primary-disabled`| `#c4b5f4` | Disabled login button    |
| `--color-bg-page`         | `#f2f2f2` | Login page background    |
| `--color-border`          | `#d4d4d4` | Input borders            |
| `--color-border-focus`    | `#6c2bd9` | Focused input border     |
