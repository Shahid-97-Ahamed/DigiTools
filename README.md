# 🚀 DigiTools — Premium Digital Tools Marketplace

DigiTools is a responsive single-page marketplace where creators can browse and
"buy" premium digital tools — design suites, AI writers, automation apps and
more. Products are loaded from local JSON, and a fully working cart lets you add
items, remove them and check out, with friendly toast notifications for every
action.

**Live Site:** _add your deployed link here_
**Repository:** _add your GitHub link here_

---

## ✨ Features

1. **Product / Cart toggle** — one clean section switches between the product
   catalogue (shown by default) and a live cart, with an empty-state message
   when nothing has been added.
2. **Full cart flow with toast alerts** — add to cart, remove individual items,
   see a running item count in the navbar and a live total, then "Proceed to
   Checkout" to clear the cart. Every action fires a
   [React-Toastify](https://fkhadra.github.io/react-toastify/) notification.
3. **Fully responsive design** — a 3-column product grid, mobile-first layout
   and accessible, keyboard-focusable controls that adapt from phones to
   desktops.

---

## 🛠️ Technologies Used

- **React.js** (Vite) — component-based UI
- **Tailwind CSS** + **DaisyUI** — utility-first styling and theming
- **JavaScript (ES6+)**
- **React-Toastify** — toast notifications
- **JSON** — local product data

---

## 📦 Getting Started

Requires [Node.js](https://nodejs.org/) 18+.

```bash
# 1. install dependencies
npm install

# 2. start the dev server
npm run dev

# 3. build for production
npm run build
```

Then open the printed local URL (usually `http://localhost:5173`) in your
browser.

---

## 📁 Project Structure

```
src/
├── assets/          # images and product icons
├── components/      # Navbar, Banner, Stats, MainSection, ProductCard,
│                    #   Cart, Steps, Pricing, Footer
├── data/
│   ├── products.json  # 8 products with id, name, price, features, icon...
│   └── icons.js       # maps icon keys to imported images
├── App.jsx          # holds cart state + toast logic
├── main.jsx         # app entry
└── index.css        # Tailwind + custom styles
```

---

## 🧩 How the cart works

- Clicking **Buy Now** adds a product to the cart, bumps the navbar counter and
  briefly shows "Added to cart ✓" on the button.
- The **Cart** view lists each item (icon, name, price) with a **Remove**
  button and shows the live total.
- **Proceed to Checkout** confirms the order with a toast and empties the cart.
