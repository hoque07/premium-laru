# প্রিমিয়াম লারু — V1

একটি সম্পূর্ণ বাংলা, responsive এবং GitHub Pages-ready static e-commerce demo। React, TypeScript, Vite ও React Router দিয়ে তৈরি।

## Live-ready বৈশিষ্ট্য

- বাংলা premium landing page
- animated hero ও floating লারু background
- responsive header ও mobile menu
- সকল পণ্য, search, category filter এবং sorting
- আলাদা product details page
- combo offer page
- LocalStorage cart ও quantity control
- wishlist
- `NARU10` ও `FESTIVE15` demo coupon
- district অনুযায়ী demo delivery charge
- multi-option checkout UI
- demo order creation ও order success page
- order ID + phone দিয়ে tracking
- contact form demo
- privacy, delivery এবং refund policy pages
- LocalStorage orders-সহ demo admin dashboard
- GitHub Actions দিয়ে GitHub Pages deployment

## গুরুত্বপূর্ণ সীমাবদ্ধতা

এটি **static V1 storefront**। GitHub Pages server-side backend, database বা secure payment callback চালাতে পারে না। তাই:

- বিকাশ/নগদ option UI demo, কোনো আসল টাকা নেওয়া হয় না।
- order, cart ও wishlist browser `LocalStorage`-এ থাকে।
- অন্য device বা browser-এ data দেখা যাবে না।
- admin dashboard স্থায়ী database CRUD নয়।
- contact form কোনো আসল email পাঠায় না।

Production store চালুর আগে একটি secure backend, database, authentication, approved payment gateway, food-safety policy এবং আইনসম্মত privacy/refund terms যোগ করতে হবে।

## প্রয়োজনীয় সফটওয়্যার

- Node.js 22 বা পরবর্তী compatible version
- npm
- VS Code
- Git

## VS Code-এ রান করুন

Zip extract করে project folder VS Code-এ খুলুন। Terminal-এ চালান:

```bash
npm install
npm run dev
```

Terminal-এ দেখানো local URL খুলুন। সাধারণত:

```text
http://localhost:5173
```

## Validation ও production build

```bash
npm run check
npm run build
npm run preview
```

Production output তৈরি হবে:

```text
dist/
```

## Demo তথ্য

### কুপন

- `NARU10` — ৳৫০০+ অর্ডারে ১০% ছাড়, সর্বোচ্চ ৳১৫০
- `FESTIVE15` — ৳১,০০০+ অর্ডারে ১৫% ছাড়, সর্বোচ্চ ৳৩০০

### অ্যাডমিন

পেজ:

```text
/#/admin
```

Demo code:

```text
laru2026
```

## GitHub-এ push

নতুন empty repository তৈরি করে project folder-এর terminal-এ চালান:

```bash
git init
git add .
git commit -m "feat: build Premium Laru V1 storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

`YOUR_USERNAME` এবং `YOUR_REPOSITORY` নিজের তথ্য দিয়ে বদলাবেন।

## GitHub Pages চালু করুন

1. GitHub repository খুলুন।
2. **Settings → Pages** এ যান।
3. **Build and deployment → Source** হিসেবে **GitHub Actions** নির্বাচন করুন।
4. `main` branch-এ push হলে `.github/workflows/deploy.yml` build ও deploy করবে।
5. **Actions** tab-এ workflow সফল হলে live URL পাওয়া যাবে।

Vite config-এ `base: './'` এবং app-এ `HashRouter` ব্যবহার করা হয়েছে, তাই repository নাম আগে থেকে না জানলেও GitHub Pages subpath-এ routes ও assets কাজ করবে।

## প্রধান route

```text
/#/
/#/products
/#/products/sonali-tiler-laru
/#/combos
/#/cart
/#/checkout
/#/track-order
/#/wishlist
/#/about
/#/contact
/#/admin
```

## ছবি পরিবর্তন

নিজের high-quality, watermark-free এবং ব্যবহারের অধিকার আছে এমন product image `public/images/` folder-এ রাখুন। এরপর `src/data/products.ts`-এর `image` path পরিবর্তন করুন। বর্তমান SVG artwork project-এর জন্য তৈরি original placeholder illustration।

## Production V2 সুপারিশ

- Next.js বা secure API backend
- Supabase/PostgreSQL
- admin authentication ও role-based access
- product/order/inventory database
- approved Bangladesh payment gateway
- server-side price verification
- SMS/WhatsApp notification
- image storage/CDN
- food allergen ও shelf-life verification
- analytics, SEO এবং custom domain
