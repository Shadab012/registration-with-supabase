# Next.js + Supabase Starter Kit

This is a **Next.js Starter Kit** for building a modern **authentication and registration system** using **Supabase**. It includes separate layout setups for **Dashboard**, **Authentication**, and **Public** routes, making it easy to scale and customize your app.

---

## Features

- **Next.js 16** with the App Router
- **Supabase Auth integration** (email/password + OAuth like Google)
- **Cookie-based session management**
- **AuthLayout** for sign-in/sign-up pages
- **MainLayout** for public pages
- **Client & server Supabase setup** for SSR and API routes
- **Simple theming** with Tailwind CSS

---

## Environment Variables

Create a `.env.local` file at the root of your project and add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

## Install dependencies:

npm install
# or
yarn
# or
pnpm install

## Running the Development Server
npm run dev
# or
yarn dev
# or
pnpm dev
```
