<p align="center">
  <img src="public/vyora-logo.svg" alt="Vyora" width="220" />
</p>

<h1 align="center">Vyora – AI Career Coach</h1>

<p align="center">
  Resumes, cover letters, interview practice and industry insights, powered by Gemini AI.
</p>

---

**Vyora** (formerly *Saarthi*) is a full-stack AI career platform that helps you through every stage of a job search: build an ATS-friendly resume, write targeted cover letters, practise interviews with instant feedback, track applications, and follow salary and hiring trends in your industry.

The name blends the Sanskrit *vyuha* (strategy, formation) with *aura*: a career strategist in your corner. The logo is a "V" drawn as a rising trajectory, climbing toward a guiding spark.

---

## Features

| Feature | What it does |
|---------|--------------|
| **AI Resume Builder** | Write and polish an ATS-friendly resume with AI suggestions, then export it as a PDF. |
| **Cover Letter Assistant** | Generate a cover letter tailored to a specific company and job description. |
| **Interview Coach** | Take AI-generated quizzes and mock interviews for your role, with feedback and a performance trend. |
| **Industry Insights** | Salary ranges, demand, growth and key skills for your industry, refreshed weekly in the background. |
| **Job Tracker** | Keep every application and its status in one place. |
| **AI Chat Assistant** | Ask career questions anytime. |
| **Resume Parsing** | Upload a PDF or Word resume and Vyora reads it for you. |
| **Multi-language UI** | English, Hindi and Spanish. |
| **Secure Accounts** | Sign-in and sessions handled by Clerk. |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** (App Router) | Framework, server actions, API routes |
| **React 19** | UI |
| **Tailwind CSS v4 + shadcn/ui** | Styling and components |
| **Clerk** | Authentication |
| **Google Gemini** | AI generation |
| **Prisma + Neon Postgres** | Database |
| **Inngest** | Scheduled background jobs (industry insights) |
| **Recharts** | Charts |
| **Render** | Hosting |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/sahilmishra108/saarthi.git
cd saarthi
npm install
```

`npm install` also runs `prisma generate`.

### 2. Environment variables

Create a `.env` file in the project root:

```env
# Database (Neon or any Postgres)
DATABASE_URL=postgresql://user:password@host/db?sslmode=require

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Google Gemini
GEMINI_API_KEY=...

# Inngest (production only)
INNGEST_EVENT_KEY=...
INNGEST_SIGNING_KEY=...
```

### 3. Set up the database

```bash
npx prisma migrate deploy
```

### 4. Run it

```bash
npm run dev
```

Open http://localhost:3000.

---

## Deploying to Render

The repository includes a [`render.yaml`](render.yaml) blueprint.

1. Push your code to GitHub.
2. In the [Render dashboard](https://dashboard.render.com), choose **New → Blueprint** and select this repository. (Or create a **Web Service** by hand with the settings below.)
3. Enter the environment variables listed above when Render asks for them.
4. Deploy. Render redeploys automatically on every push to `master`.

| Setting | Value |
|---------|-------|
| Runtime | Node |
| Build command | `npm install && npx prisma migrate deploy && npm run build` |
| Start command | `npm start` |
| Node version | `NODE_VERSION=20` |

After the first deploy:

- Add your Render URL (e.g. `https://vyora.onrender.com`) to the allowed origins in Clerk.
- In Inngest, sync the app at `https://<your-app>.onrender.com/api/inngest`.

> On Render's free plan the service sleeps after 15 minutes of inactivity, so the first request after a pause takes a little longer.

---

## Project Structure

```
app/          Routes (landing, dashboard, resume, interview, cover letters, job tracker, API)
actions/      Server actions (Gemini calls, database reads and writes)
components/   Shared UI, including the logo and shadcn/ui components
lib/          Prisma client, Inngest functions, helpers, translations
prisma/       Database schema and migrations
public/       Static assets
```

---

## Roadmap

- AI career-gap analysis with learning paths
- Job board integration (LinkedIn, Indeed)
- Admin dashboard for usage and trends

---

## Contact

**Sahil Mishra**

- Email: sahilvatsa959@gmail.com
- LinkedIn: https://www.linkedin.com/in/sahil-mishra-b54b59257

---

Released under the [MIT License](LICENSE).
