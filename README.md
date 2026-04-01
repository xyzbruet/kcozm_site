# KCOZM Salon | Premium Salon Chain Web Application

Welcome to the **KCOZM Salon** repository! This is a modern, static and highly dynamic web platform designed for Asia's most awarded premium salon chain.

This project handles the complete digital presence for **KCOZM**, dividing capabilities strictly between a sleek user-facing interface (`main_panel`) and a comprehensive business dashboard (`admin_panel`).

---

## 🏗️ Project Architecture

The repository is modularized into two independent application panels:

### 1. Main Panel (`/main_panel`)
The core user experience offering dynamic routing, stunning UI, and seamless functionality.
- **Frontend Pages:** Real-time booking, robust e-commerce shop, franchise info, offers, dynamic salon-finder, and user accounts.
- **Service Hubs:** Specialized landing pages for Bridal, Groom, Ladies, Gents, and Kids.
- **Assets:** Organized securely under `/assets/css`, `/assets/js`, and `/assets/images`. 

### 2. Admin Panel (`/admin_panel`)
The operational backbone of the KCOZM brand. Provides secure dashboards and system management for staff and franchises. 
- **Management Features:** Includes Staff roles, customer CRM, extensive service category configuration, reports, orders, and payment tracking.
- **Forms:** Customized internal forms for managing franchises, bridal bookings, and styling settings.

---

## 🎨 Design & Technology
- **Tech Stack:** Built on native Web Technologies (Vanilla HTML5, CSS3, ES6 JavaScript) for maximum performance and complete design control without library bloat. 
- **Typography:** Custom imported "Playfair Display" and "Poppins" from Google Fonts for a distinct, high-impact aesthetic.
- **UI Aesthetics:** Rich immersive layouts, gold-accented luxurious design elements, responsive hamburger navigation, glassmorphism overlays, and smooth hero scroll interactions.

---

## 🚀 Quick Start

To run the application locally, you do not need intensive build systems (for the `main_panel`). 
Simply serve the folders on a local development server.

1. Clone the repository:
   ```bash
   git clone https://github.com/xyzbruet/kcozm_site.git
   ```
2. Using a basic HTTP server (like VSCode Live Server or Python):
   ```bash
   # From the root directory:
   npx serve .
   ```
3. Open `http://localhost:3000/main_panel/index.html` to view the user-facing site.
4. Open `http://localhost:3000/admin_panel/index.html` to view the dashboard interface.

---

## 🤝 Contributing

When contributing to this repository, please ensure that:
1. You keep administrative files strictly confined to `/admin_panel`.
2. Any new stylistic images or Javascript logic for users are stored inside `/main_panel/assets/`.
3. Links are strictly relative to maintain cross-environment functionality.
