# 📤 How to run this project & publish it to GitHub

## 1. Open in VS Code and run it

```bash
npm install      # install dependencies (creates node_modules/)
npm run dev      # start the dev server → http://localhost:5173
```

## 2. Push to GitHub with 8 meaningful commits

The assignment asks for **at least 8 commits with meaningful messages**. The
commands below create exactly that, in logical milestones, using *your* git
identity.

First make an **empty** repository on GitHub (no README/gitignore), copy its
URL, then run:

```bash
# make sure git knows who you are (only needed once per machine)
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"

git init

git add package.json package-lock.json vite.config.js tailwind.config.js postcss.config.js index.html .gitignore
git commit -m "chore: set up Vite + React + Tailwind + DaisyUI project"

git add src/main.jsx src/index.css
git commit -m "feat: add app entry point and global styles"

git add src/data/products.json src/data/icons.js src/assets
git commit -m "feat: add product JSON data and icon assets"

git add src/components/Navbar.jsx
git commit -m "feat: build responsive navbar with cart badge"

git add src/components/Banner.jsx src/components/Stats.jsx
git commit -m "feat: add hero banner and stats section"

git add src/components/ProductCard.jsx src/components/Cart.jsx src/components/MainSection.jsx src/App.jsx
git commit -m "feat: add product grid, cart, and product/cart toggle with toasts"

git add src/components/Steps.jsx src/components/Pricing.jsx src/components/Footer.jsx
git commit -m "feat: add steps, pricing, and footer sections"

git add README.md PUBLISH_GUIDE.md
git commit -m "docs: add project README and publish guide"

# connect and push (replace the URL with your repo)
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

That gives you **8 commits**. Feel free to add more as you tweak things.

## 3. Deploy a live site (optional but required for submission)

Easiest option — **Netlify**:

1. Run `npm run build` (creates a `dist/` folder).
2. Go to https://app.netlify.com/drop and drag the `dist` folder in.
3. Copy the live URL into your README and your submission.

Or connect the GitHub repo to **Vercel** / **Netlify** and let it build with:

- Build command: `npm run build`
- Publish directory: `dist`
