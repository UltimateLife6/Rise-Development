# Connect Rise Development to GitHub & Vercel

Your project is already initialized with Git and has an initial commit. Follow these steps to push to GitHub and deploy on Vercel.

---

## 1. Create a GitHub repository

1. Go to [github.com/new](https://github.com/new).
2. **Repository name:** e.g. `rise-development` or `Rise-Development-2.0`.
3. Choose **Public** (or Private if you prefer).
4. **Do not** add a README, .gitignore, or license (this repo already has them).
5. Click **Create repository**.

---

## 2. Push this project to GitHub

In your terminal, from the project folder:

```bash
cd "/Users/lifejaeemcunningham/Code/Rise Development 2.0"

# Add your new repo as remote (replace YOUR_USERNAME and YOUR_REPO with your actual GitHub username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push the main branch
git push -u origin main
```

If GitHub shows you a repo URL with SSH (e.g. `git@github.com:...`), you can use that instead of the `https://` URL.

---

## 3. Deploy on Vercel (connect to GitHub)

1. Go to [vercel.com](https://vercel.com) and sign in (use **Continue with GitHub** if you have a GitHub account).
2. Click **Add New…** → **Project**.
3. **Import** the repository you just pushed (e.g. `rise-development`). Select it and click **Import**.
4. Vercel will detect Next.js. Leave the defaults:
   - **Framework Preset:** Next.js  
   - **Root Directory:** .  
   - **Build Command:** `next build` (default)  
   - **Output Directory:** (default)
5. Click **Deploy**. Wait for the build to finish.
6. Your site will get a URL like `https://rise-development-xxxx.vercel.app`. You can add a custom domain later in **Project Settings → Domains**.

---

## 4. Automatic deploys

Once the project is connected to GitHub in Vercel:

- Every **push to `main`** triggers a new deployment.
- Pull requests get preview URLs so you can test before merging.

---

## Quick reference

| Step              | Where / Command |
|-------------------|-----------------|
| Create GitHub repo | [github.com/new](https://github.com/new) |
| Add remote & push  | `git remote add origin https://github.com/USER/REPO.git` then `git push -u origin main` |
| Deploy             | [vercel.com](https://vercel.com) → Add New → Project → Import your repo |
