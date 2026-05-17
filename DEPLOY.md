# 🚀 Deploy to GitBook + GitHub Pages

Follow these steps to publish the **animated storybook** and **GitBook** together.

---

## Part 1 — Put code on GitHub

### 1. Create a new repository on GitHub

* Name example: `secp-regulations-guide`
* Public repository
* Do **not** add README (we already have one)

### 2. Push this folder

Open PowerShell in this folder:

```powershell
cd C:\Users\User\secp-regulations-guide
git init
git add .
git commit -m "SECP kid-friendly guide with animated storybook and GitBook structure"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/secp-regulations-guide.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Part 2 — Connect GitBook

1. Go to [https://www.gitbook.com](https://www.gitbook.com) and sign in
2. Create a **new Space** (or open an existing one)
3. Click **Integrations** → **GitHub Sync** → **Install & authorize**
4. Choose your repository: `secp-regulations-guide`
5. Branch: `main`
6. Root folder: `/` (default — uses `.gitbook.yaml`)
7. Click **Sync** — GitBook reads `SUMMARY.md` and all chapter files

{% hint style="info" %}
GitBook will show all pages from `SUMMARY.md`. The animated game lives in `interactive/index.html`.
{% endhint %}

---

## Part 3 — Host the animated storybook (GitHub Pages)

GitBook markdown cannot run full animations — so we host the game on **GitHub Pages** and link to it.

### Option A — GitHub Actions (recommended)

This repo includes `.github/workflows/pages.yml`. After you push to GitHub:

1. Open your repo on GitHub
2. **Settings** → **Pages**
3. Source: **GitHub Actions**
4. Wait 1–2 minutes — your site will be at:

`https://YOUR_USERNAME.github.io/secp-regulations-guide/interactive/`

### Option B — Manual Pages

1. **Settings** → **Pages**
2. Source: **Deploy from branch**
3. Branch: `main` → folder `/ (root)`
4. Save

---

## Part 4 — Embed game inside GitBook (optional)

After GitHub Pages works, edit `README.md` in GitBook (or on GitHub) and add at the top:

```html
<iframe src="https://YOUR_USERNAME.github.io/secp-regulations-guide/interactive/" width="100%" height="700" style="border:0;border-radius:12px;"></iframe>
```

Replace `YOUR_USERNAME` with yours. Readers can play the game **inside** GitBook!

---

## Part 5 — Update later

```powershell
git add .
git commit -m "Update content"
git push
```

GitBook syncs automatically from GitHub.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| GitBook shows empty | Check `.gitbook.yaml` and `SUMMARY.md` exist at repo root |
| Game link 404 | Enable GitHub Pages; wait 2 min; check URL ends with `/interactive/` |
| iframe blank in GitBook | Use full `https://` URL; repo must be **public** |
| Sync conflict | Edit only on GitHub OR only in GitBook, not both at once |

---

## Quick test locally

Double-click: `interactive/index.html` — works without internet (except fonts).
