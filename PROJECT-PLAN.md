# Premium Laru V1 Architecture

## Frontend
React + TypeScript + Vite + React Router HashRouter.

## Persistence
Browser LocalStorage: cart, wishlist and demo orders.

## Deployment
Static `dist` artifact deployed by GitHub Actions to GitHub Pages.

## Security boundary
No secrets, real payments, customer database or privileged server actions are included. The demo admin only reads local browser data.

## Upgrade path
Replace static product data with database queries, move order creation and price calculation to a trusted server, add real authentication, then connect an approved payment provider using server-side verification and callbacks.
