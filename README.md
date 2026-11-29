# Foodie — Responsive Food Delivery App Interface

**Web Dev I Lab Assignment 5 — Capstone Responsive Website Project**

## Project Title & Theme
- **Project Title:** Foodie — Food Delivery Web Interface
- **Chosen Theme:** Food Delivery App (Menu page with featured items, category filters, restaurant cards, promo offers, customer testimonials, and order/inquiry form)
- **Tech Stack:** Pure HTML5 & CSS3 (No JavaScript frameworks or external CSS libraries)

## Sections Implemented
1. **Header & Primary Navigation (`<header>`, `<nav>`):** Sticky navigation bar with custom SVG brand logo, internal section links, Login/Sign Up buttons, and an accessible `"Skip to main content"` link.
2. **Hero / Banner (`<section>`):** High-impact split banner with keyframe fade-and-slide entrance animation, tagline, CTA buttons, featured culinary imagery, and a floating location + category search bar.
3. **Browse by Category (`<section>`):** 6-column responsive CSS Grid showcasing Pizza, Burgers, Sushi, Indian, Chinese, and Desserts with hover elevation effects.
4. **Featured Restaurants (`<section>`, `<article>`):** 4-column card grid highlighting *Pizza Palace*, *Burger Hub*, *Sushi World*, and *Spice Route* with ratings, delivery estimates, and cuisine tags.
5. **Popular Menu & Filter Sidebar (`<aside>`, `<section>`, `<article>`):** Two-column layout pairing a visual filter sidebar (Dietary Preference, Cuisine Type, Sort By) with a 3-column menu grid featuring dish descriptions, vegetarian badges, prices, and order buttons.
6. **Promo Offers (`<section>`, `<article>`):** Highlighted deal cards for first-order discounts, free delivery thresholds, and Friday burger specials.
7. **Customer Testimonials (`<section>`, `<article>`):** 3-column review grid with customer avatars, 5-star ratings, and feedback quotes.
8. **Quick Order & Catering Inquiry Form (`<section>`, `<form>`):** Accessible HTML5 form with associated `<label>` elements, `required` attributes, placeholders, dropdown selection, and validation styling.
9. **Footer (`<footer>`):** Multi-column Flexbox/Grid footer with quick links, contact details, custom SVG social media icons, and copyright notice.

## Layout Techniques & Breakpoints
- **Layout Techniques:**
  - **CSS Flexbox:** Used for the header bar, navigation links, button groups, hero search bar, card metadata rows, and social icon alignment.
  - **CSS Grid:** Used for the hero split layout, 6-column category grid, 4-column restaurant grid, sidebar + menu layout, 3-column promo offers, 3-column testimonials, and 4-column footer.
  - **CSS Custom Properties (`:root`):** Centralized tokens for colors, spacing scale, typography, border radii, shadows, and smooth transitions (`all 0.25s ease`).
- **Responsive Breakpoints:**
  - **Desktop (`>= 1024px`):** Full multi-column grids (6-col categories, 4-col restaurants, sidebar + 3-col menu).
  - **Tablet (`<= 1023px`):** Adapts grids to 3-column categories, 2-column restaurants, stacked filter sidebar, and 2-column menu.
  - **Mobile / Small Tablet (`<= 768px`):** Stacks header items vertically and transitions all card grids into clean single-column (`1fr`) layouts.
  - **Small Mobile (`<= 480px`):** Adjusts root font size (`15px`), section padding, and full-width touch-friendly buttons.

## How to Open & View Locally
1. Download or clone the repository:
   ```bash
   git clone https://github.com/Anshaj17/capstone-AnshumanJena-lab5.git
   ```
2. Navigate into the project folder:
   ```bash
   cd capstone-AnshumanJena-lab5
   ```
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari) or run VS Code **Live Server**.
