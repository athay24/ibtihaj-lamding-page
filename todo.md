# Ibtihaj Tea Landing Page - TODO

## Features to Implement

- [x] Hero Section with headline, sub-headline, and "Shop Our Signature Tea" button
- [x] Trust Badges Section with 4 horizontal badges (Cash on Delivery, Home Delivery, 100% Authentic, Money Back Guarantee)
- [x] Product & Offer Section with two-column layout (product images + details)
- [x] Product pricing and features (200g/500g packs with prices and key features)
- [x] Order buttons (Messenger and Phone call links)
- [x] Social Proof Section with customer testimonials
- [x] Brand Story Section ("Our Passion, Your Perfect Cup" and "Tired of Ordinary Tea?")
- [x] Footer with logo, social links, contact, and copyright
- [x] Navigation bar with Ibtihaj logo
- [x] Smooth scroll functionality for "Shop Our Signature Tea" button
- [x] Responsive design for mobile and desktop
- [x] Design styling (colors, typography, spacing)

## Recent Updates

- [x] Replace navigation text with Ibtihaj logo image
- [x] Make logo clickable to return to home page

- [x] Add 200g packaging image to product section
- [x] Add 500g packaging image to product section
- [x] Update 200g price to 200 BDT
- [x] Update feature text to "Less Tea More Taste"

- [x] Add Instagram link to footer
- [x] Add WhatsApp messaging option to footer

- [x] Add navigation bar with Shop, Reviews, Our Story, Contact links
- [x] Add tea brewing image as hero background
- [x] Update Facebook link to https://www.facebook.com/Ibtihaj.store
- [x] Update Messenger link to https://m.me/Ibtihaj.store

- [x] Fix mobile navigation bar visibility
- [ ] Add database support to website

- [x] Add "Order Now" button to navigation bar
- [x] Add titles for 200g and 500g product packs
- [x] Update reviews section to horizontal auto-scrolling carousel with 5 new reviews


## E-Commerce Phase 1 Upgrade

- [x] Create Global Cart Context (CartContext.tsx)
- [x] Add Shopping Cart icon and badge to navbar
- [x] Create Cart Side-Panel component
- [x] Update Product section with "Add to Cart" buttons


## E-Commerce Phase 2 - Checkout & Database

- [x] Upgrade project to include database support
- [x] Create database schema for orders and customers
- [x] Create Checkout page component
- [x] Implement COD payment method
- [ ] Add persistent cart storage (localStorage)
- [x] Create order management API endpoints
- [ ] Implement order confirmation page


## Bug Fixes

- [x] Fixed React hooks error - moved useCart hook call from onClick handlers to component level

- [x] Fixed NaN orderId issue in order creation - used Drizzle's $returningId() method


## Order Confirmation Page

- [x] Create OrderConfirmation page component
- [x] Display order success message
- [x] Show order number and details
- [x] Add navigation back to home
