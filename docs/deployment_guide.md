# 🚀 Deployment Guide for ALPHA AI

This guide will help you publish your **ALPHA AI** platforms to the web for free using **Vercel** or **Netlify**.

---

## ✅ Prerequisites

1.  **Git Installed**: You likely have this, but if not, download from [git-scm.com](https://git-scm.com/).
2.  **GitHub Account**: You need a [GitHub account](https://github.com/) to host your code.
3.  **Supabase Project**: Your database is already set up on Supabase.

---

## 📦 Step 1: Push Code to GitHub

Before deploying, you need to put your code on GitHub.

1.  **Initialize Git** (if not done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit of ALPHA AI"
    ```

2.  **Create a New Repository**:
    - Go to [GitHub.com/new](https://github.com/new)
    - Name it `alpha-ai`
    - Make it **Public** or **Private**
    - Click **Create repository**

3.  **Push your code**:
    - Copy the commands shown on GitHub under "…or push an existing repository from the command line".
    - It will look like this:
      ```bash
      git remote add origin https://github.com/YOUR_USERNAME/alpha-ai.git
      git branch -M main
      git push -u origin main
      ```

---

## ⚡ Step 2: Deploy to Vercel (Recommended)

Vercel is the creators of Next.js and has excellent support for Vite/React apps.

1.  **Sign Up**: Go to [vercel.com](https://vercel.com/) and sign up with **GitHub**.
2.  **New Project**:
    - Click **"Add New..."** -> **"Project"**
    - Find your `alpha-ai` repo in the list and click **Import**.
3.  **Configure Project**:
    - **Framework Preset**: It should auto-detect "Vite".
    - **Root Directory**: `./` (default)
    - **Build Command**: `npm run build` (or `vite build`)
    - **Output Directory**: `dist`
4.  **Environment Variables** (Crucial!):
    - Expand the **"Environment Variables"** section.
    - Add the keys from your local `.env` file (or what we set up in Step 1):
      - `VITE_SUPABASE_URL` : Your Supabase project URL
      - `VITE_SUPABASE_ANON_KEY` : Your Supabase Anon Key
5.  **Deploy**:
    - Click **Deploy**.
    - Wait about a minute.

🎉 **Done!** You will get a URL like `https://alpha-ai-tau.vercel.app`.

---

## 🌍 Step 3: Configure Supabase

You need to tell Supabase to accept requests from your new website URL.

1.  Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2.  Go to **Authentication** -> **URL Configuration**.
3.  **Site URL**: Set this to your new Vercel URL (e.g., `https://alpha-ai.vercel.app`).
4.  **Redirect URLs**: Add `https://alpha-ai.vercel.app/**`.
5.  Click **Save**.

---

## 🌐 Step 4: Deploy to Netlify (Alternative)

If you prefer Netlify:

1.  **Sign Up**: Go to [netlify.com](https://netlify.com/) and sign up with GitHub.
2.  **Add New Site**: Click **"Add new site"** -> **"Import an existing project"**.
3.  **Connect GitHub**: Authorize Netlify to access your repos.
4.  **Pick Repo**: Select `alpha-ai`.
5.  **Build Settings**:
    - **Build command**: `npm run build`
    - **Publish directory**: `dist`
6.  **Environment Variables**:
    - Click **"Show advanced"** -> **"New variable"**.
    - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
7.  **Deploy**: Click **Deploy site**.

---

## ⚡ Option 3: Netlify "Drag & Drop" (Easiest - No Git Required)

If you don't want to use Git or commands, this is the **fastest** way.

1.  **Build your project**:
    - Double-click `build_app.bat`.
    - Make sure you see a `dist` folder appear in your project.
2.  **Go to Netlify**:
    - Log in to [app.netlify.com](https://app.netlify.com).
    - Go to the "Sites" tab.
3.  **Drag and Drop**:
    - Drag your **`dist`** folder (not the whole project, just the `dist` folder) right onto the specific area on the Netlify page that says "Drag and drop your site output folder here".
4.  **Configure Environment**:
    - Once uploaded, go to **Site settings** -> **Environment variables**.
    - Add your Supabase keys (`VITE_SUPABASE_URL`, etc.).
5.  **Done!** Your site is online.

---

## 🔄 Updating Your Site

Whenever you want to update your live site:

1.  Make changes to your code locally.
2.  Commit and push:
    ```bash
    git add .
    git commit -m "Updated features"
    git push
    ```
3.  Vercel/Netlify will **automatically** detect the change and re-deploy your site!
