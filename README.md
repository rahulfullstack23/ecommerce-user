# FurniNest User
React, Context API, useState/useEffect, Swiper, React Router, Firebase REST (no Firebase SDK). Each page/component has JSX and CSS in its own folder.

## Run
Copy `.env.example` to `.env` (already included for local use), npm install, npm run dev. For Vercel add the three VITE variables and redeploy. Enable Email/Password authentication. Use the existing Realtime Database. No Firestore needed.

## Data
products/{id}: name, category (slug), optional categoryId, price (number), quantity (number), description, image, optional images array. categories/{id}: name, slug, image. users/{uid}/addresses/{id}: saved addresses. orders/{id}: userId, customerName, customerEmail, products, totalAmount, address, paymentMethod, paymentStatus, orderStatus, createdAt. Compatible with the supplied admin project schema. Add categories in Firebase or Admin.

## Security
Use database.rules.example.json as a starting point; replace public test-mode root permissions. Admin needs custom claim. Rules are not a production checkout validation system. Orders do not decrement stock automatically; use a trusted server transaction for inventory and authoritative price validation before production. Session tokens are stored locally for this demo. Use dummy customer data until secured.

## Images
Existing FurniNest design retained; slider uses existing Unsplash URLs rather than unverified Nilkamal assets. Replace banners in Home.jsx with authorized reference image URLs. External image availability not guaranteed.
