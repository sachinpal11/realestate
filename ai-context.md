# AI Context – Full Engineering Blueprint

## 1. Tech Stack (STRICT)

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

---

## 2. Tailwind Config (MANDATORY)

### Extend Theme

- borderRadius:
  - xl: 20px
  - 2xl: 24px

- boxShadow:
  - soft: 0 10px 30px rgba(0,0,0,0.08)

---

## 3. Component Architecture

/components
  /layout
  /sections
  /ui

---

## 4. Section Implementation Details

---

## Navbar

- sticky after scroll
- initial transparent
- on scroll → white bg + shadow

---

## Hero

- use next/image
- priority loading
- overlay div

---

## Search Filter

- use flex row
- responsive → stack on mobile

---

## Property Grid

### Desktop
- grid-cols-3

### Tablet
- grid-cols-2

### Mobile
- grid-cols-1

---

## FAQ

- use controlled state
- only one open at a time

---

## Testimonials

- optional carousel (embla)

---

## 5. Animation Implementation

### Framer Motion

Use for:
- fade-up sections
- hover scale cards
- CTA appearance

---

## 6. Responsiveness Rules

### Mobile Changes

- navbar → hamburger
- hero text smaller (32px)
- search → vertical stack
- grid → single column

---

## 7. Image Handling

- next/image mandatory
- sizes attribute required
- lazy loading except hero

---

## 8. Accessibility

- buttons must have aria-label
- accordion must be keyboard accessible

---

## 9. Performance Rules

- no large JS bundles
- split components
- lazy load below fold

---

## 10. Folder Structure

/app
/components
/public/images
/styles

---

## 11. Naming Conventions

- components: PascalCase
- files: kebab-case

---

## 12. Reusable Components

- Button
- Card
- Container
- SectionWrapper

---

## 13. State Handling

- useState (local)
- Zustand (if needed)

---

## 14. Deployment

- Vercel
- Edge enabled

---

## 15. AI BUILD INSTRUCTIONS (CRITICAL)

When using AI:

INPUT:
- this file
- ai-design.md
- UI screenshot

PROMPT:

"Build a pixel-perfect real estate landing page.
Follow spacing, typography, colors, and layout EXACTLY.
Use reusable components and Tailwind.
Do not simplify design."

---

## 16. Future Scope

- add filters API
- add property detail page
- add authentication