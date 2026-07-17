# Krushit V Buch — Developer Portfolio

A professional, recruiter-first developer portfolio website highlighting cross-platform mobile development experience and technical leadership. Designed with a dark aesthetic, custom typography, clean monospace details, and a single electric cyan accent.

---

## 👤 About the Developer

**Krushit V Buch** is a results-driven Flutter Developer and mobile application engineer with over 2.5 years of experience building production-grade cross-platform apps across insurance, finance, POS, and SME ERP domains. 

- **Core Expertise:** Flutter & Dart, Clean Architecture, State Management (Riverpod, BLoC, Provider), offline-first architectures, and production deployments.
- **Leadership & Process:** Experienced Team Lead running sprint planning, mentorship, code reviews, and client communication.
- **Academic Profile:** Pursuing MTech in Software Engineering (Software Product Management) at BITS Pilani.
- **Contact:** [krushitvbuch@gmail.com](mailto:krushitvbuch@gmail.com) | +91 94275 02425 | [LinkedIn](https://linkedin.com/in/krushitvbuch) | [GitHub](https://github.com/Krushit-Buch)

---

## 🚀 Website Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (v4)
- **Animations:** Framer Motion (subtle, high-performance page entrance triggers only)
- **Fonts:** Inter (sans-serif for body/headings) & JetBrains Mono (monospace for tags, labels, and accents)
- **Contact Integration:** Formspree

---

## 🛠️ Project Structure

The project uses a clean modular component architecture separating data from presentation logic:

```
src/
  components/
    Navbar.jsx          # Sticky header navigation with active state and mobile menu
    Hero.jsx            # Asymmetric hero, headline, quick social links, and main CTAs
    CredibilityBar.jsx  # Horizontal highlight strip showing key professional achievements
    About.jsx           # Background summary, career trajectory, and leadership values
    Skills.jsx          # Grouped skill category cards using hover glow effects
    Experience.jsx      # Interactive timeline featuring expanded & compact internship details
    Projects.jsx        # Project showcases filtering professional work from public repos
    ProjectCard.jsx     # Smart display logic splitting GitHub sources from proprietary work
    FreelanceCTA.jsx    # Minimal single-line freelance banner callout
    Education.jsx       # Academic credentials timeline
    Contact.jsx         # Contact details, WhatsApp redirect, and Formspree messaging
    Footer.jsx          # Full sitemap footer, social links, and smooth back-to-top handler
  data/
    projects.js         # Curated list of professional & side projects
    skills.js           # Structured technology items grouped by domain
    experience.js       # Timeline data with bullet items and display flags
  App.jsx               # Page composition wrapper
  index.css             # Base rules, modern scrollbars, Tailwind imports & CSS theme tokens
  main.jsx              # React DOM entry point
```

---

## 💻 Local Development

1. **Clone the repository:**
   ```bash
   cd krushit-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```
   Output is generated under the `dist/` directory, optimized and ready for static hosting.

---

## ⚡ Key Customizations

- **Assets:** The resume file is located at `public/Resume/KrushitBuch Resume.pdf`.
- **Favicon/Logo:** The site icon is configured at `public/Logo/logo_bb.jpg`.
- **Formspree:** Integrated using form ID `mlgqjnre` inside `src/components/Contact.jsx`.
