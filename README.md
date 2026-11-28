# PGMRS — JEE Main & Advanced Physics Exam Portal + AI Plugin & Chapter-Wise PYQs

Production-ready multi-device **PGMRS** Physics platform built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Supabase + Google Gemini API**.

## Included Features
- **PGMRS Account Center:** Multi-device Teacher & Student registration, login, and quick Add Account / Switch Account flow via Supabase Auth + PostgreSQL profiles.
- **PGMRS Plugin Manager:** Toggleable **Gemini AI Physics Revision Plugin** (`@google/genai`) and **CBT Anti-Cheat AI Lock Plugin**.
- **Chapter-Wise JEE Physics PYQ Tests (Main & Advanced):** 12 Class 11 & Class 12 Physics chapters (Kinematics, WEP, Rotational Motion, Gravitation, Thermodynamics, SHM & Waves, Electrostatics, Current Electricity, Magnetism, EMI & AC, Optics, Modern Physics) launchable directly in the NTA CBT engine.
- **Teacher Portal & Real-Time Notifications:** Publish custom JEE Main & JEE Advanced Physics exams with instant Supabase Realtime notifications to students and submission alerts back to teachers.

---

## Quick Deployment Guide (Free Tier on Supabase + Vercel)

1. **Supabase Setup:** Create a free project at [supabase.com](https://supabase.com), run `supabase/schema.sql` in the SQL Editor, and copy your Project URL and anon key.
2. **Gemini API Key:** Get a free key at [Google AI Studio](https://aistudio.google.com/apikey).
3. **Run Locally or Deploy to Vercel:**
   ```bash
   cp .env.example .env.local
   # Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and GEMINI_API_KEY
   npm install
   npm run dev
   ```
   Or push to GitHub, import on [vercel.com](https://vercel.com), add the same 3 environment variables, and click **Deploy**.
