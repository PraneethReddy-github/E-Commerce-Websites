# 🛒 E-Commerce Websites

A collection of two e-commerce website frontends — **Shopaholic** and **AllInOne** — built from scratch using pure HTML, CSS, and JavaScript. These were some of my earliest web development projects, created entirely by hand **before AI coding assistants were even a thing**. Every line of code, every layout decision, every color choice — all me.

---

## 📖 The Backstory

These projects hold a special place in my journey as a developer. Back when I was just getting started with web development, I wanted to understand how real e-commerce platforms like Flipkart and Amazon were structured. So instead of watching tutorials endlessly, I opened a blank HTML file and started building.

**Shopaholic** was my very first website ever. I designed it using HTML tables for layout (yes, tables! — that's how we all started), inline styles, and external Google Fonts. It was my way of learning how product pages, navigation bars, contact forms, and login flows all come together. Looking at the code now, it's a beautiful time capsule of early learning — `<marquee>` tags, `<font>` elements, and all.

**AllInOne** came next as a more ambitious attempt. I wanted to build a single platform that combined everything — fashion, electronics, games, food delivery, medicines, travel bookings, and services — all under one roof. It features a proper CSS stylesheet, animated text carousels, Swiper.js-powered testimonial sliders, an FAQ accordion, a search bar with dynamic filtering, and even a dedicated fashion and gaming sub-page. It was a massive leap from Shopaholic in terms of complexity and design.

Both projects are **purely frontend** — no backend, no database, no frameworks. Just raw HTML, CSS, and JavaScript doing what they do best.

---

## 🗂️ Repository Structure

```
E-Commerce-Websites/
├── Shopaholic/                # My first-ever website
│   ├── shopaholic.html        # Main store landing page
│   ├── shopaholicLOGIN.html   # Login / registration form
│   ├── shopaholicsignup.html  # Signup page
│   ├── tandc.html             # Terms and conditions page
│   └── thankyou.html          # Order confirmation page
│
├── AllInOne/                  # Multi-category e-commerce platform
│   ├── home.html              # Main landing page with categories, trending, new arrivals
│   ├── fashion.html           # Fashion sub-page (men's, women's, kids wear)
│   ├── games.html             # Gaming sub-page with game listings
│   ├── loginsignup.html       # Login and signup page
│   ├── styles.css             # Main stylesheet for home.html
│   ├── fashionstyles.css      # Stylesheet for fashion.html
│   ├── games.css              # Stylesheet for games.html
│   ├── loginsignup.css        # Stylesheet for login/signup page
│   ├── js.js                  # JavaScript for search, navigation, and interactions
│   ├── loginsignup.js         # JavaScript for login/signup form logic
│   └── imgs/                  # Local images, logos, and assets
│
├── .gitignore
└── README.md
```

---

## 🛍️ Shopaholic

My **first website**. A dark-themed e-commerce storefront with a warm orange (`#f3971b`) accent palette.

### What's Inside
- **Header Navigation**: Anchor-linked navigation bar (`Home`, `Trending`, `About`, `Contact`) styled with Google Fonts (`Beau Rivage`, `Merriweather`, `Playfair Display`).
- **Deal of the Day**: Banner section with product images linking directly to Flipkart product listings.
- **Shop by Category**: Three-column product grid — Electronics, Fashion, and Accessories — each linking to live marketplace pages.
- **Trending Products**: Six product cards showcasing footwear, ethnic wear, t-shirts, sunglasses, watches, and webcams.
- **Product Catalog**: A detailed categorized list (Fashion → Men's/Women's/Kids, Electronics → Laptops/Cameras, Appliances, Accessories).
- **About Section**: Fictional company backstory with an embedded YouTube promotional video.
- **Query Form**: A contact form with fields for name, email, phone, subject, description, and file attachment.
- **Contact Footer**: Phone number, email, and Google Maps location link with social media icons (Facebook, Skype, LinkedIn, Instagram).

### Design Choices
- Built entirely with **HTML tables** for layout (old-school but functional!).
- Custom scrollbar styling with the signature orange theme.
- `<marquee>` tags for the "Great Deals / Great Discounts" animated banners.

---

## 🌐 AllInOne

A far more ambitious project — a **multi-category e-commerce platform** that aims to be a one-stop shop for everything.

### What's Inside
- **Sticky Header**: Logo, navigation bar (`Home`, `Categories`, `Support`, `About Us`, `Contact Us`), and icon-based search + login toggles.
- **Hero Section**: Animated word carousel cycling through "Fashion", "Electronics", "Games", "And More...", "In ONE Website!".
- **Category Cards**: Nine flip-animated category cards — Fashion, Accessories, Electronics, Games, Food Delivery, Reservations, Services, Medicines, and Travels.
- **Trending Section**: Product cards featuring torn jeans, hoodies, biryani, paneer rolls, Skribbl, Among Us, fancy frocks, handbags, and AirPods.
- **New Arrivals**: Another product grid with Subway Surfers, Crossy Road, chicken pasta, ice-cream cake, car services, kurthas, iPhone 13 Pro, GoPro 360, and Remdesivir (a COVID-era product!).
- **Banner Ads**: Full-width parallax-style hero banners for "All New Games of 2022" and "Mens Collection 2022".
- **FAQ Accordion**: Five expandable questions (password recovery, try-and-buy, returns, order cancellation, pricing differences).
- **Support Ticket Form**: Problem description text area, detail box, screenshot upload, and submit button.
- **About Us Video**: Auto-playing looped promotional video section.
- **Testimonials Carousel**: Swiper.js-powered review slider with team member testimonials.
- **Contact Section**: Newsletter subscription, social links, and multi-column footer.

### Sub-Pages
- **`fashion.html`**: Dedicated fashion page with men's wear, women's wear, and kids wear sections. Features product image carousels and price displays.
- **`games.html`**: Gaming page with a hero video background, game listings (Valorant, GTA V, Subway Surfers, Among Us, etc.) and genre-based categories.
- **`loginsignup.html`**: Animated login/signup toggle form with validation logic.

### Technologies Used
- **CSS**: External stylesheets with CSS variables, flexbox, hover transitions, card-flip animations, and gradient backgrounds.
- **JavaScript**: Search bar filtering, scroll-to-top button, Swiper.js carousel initialization, and form submission alerts.
- **Libraries**: Swiper.js (testimonials carousel), Font Awesome & Ionicons (icon sets).

---

## 🚀 How to Run

Since these are **purely static websites**, no build tools or servers are needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/PraneethReddy-github/E-Commerce-Websites.git
   ```
2. Open any HTML file directly in your browser:
   - **Shopaholic**: Open `Shopaholic/shopaholic.html`
   - **AllInOne**: Open `AllInOne/home.html`

3. Or use a simple local server:
   ```bash
   cd E-Commerce-Websites
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000/Shopaholic/shopaholic.html` or `http://localhost:8000/AllInOne/home.html`.

---

## 🛠️ Minor Fixes Applied
- Removed hardcoded Windows-specific local file paths (`C:\Users\Praneeth Reddy\...`) from all HTML files and replaced them with relative paths pointing to the local `imgs/` directory.

---

## 💭 A Note from the Developer

These websites aren't perfect — the code uses tables for layout, has some `lorem ipsum` placeholder text, and relies on external image URLs that may break over time. But that's exactly the point. They represent **authentic, early-stage learning** — the kind of projects every developer builds before they learn about responsive design frameworks, component libraries, or AI assistants.

I'm keeping them here as a reminder of where I started. ✨
