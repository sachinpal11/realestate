# AI Design System – Pixel Accurate Real Estate UI

## 1. Core Design Philosophy

- Visual Priority: Image-first luxury presentation
- UX Goal: Effortless browsing + trust + premium feel
- Density: Low (high whitespace)
- Interaction Style: Smooth, subtle, non-intrusive

---

## 2. Global Design Tokens

### Border Radius Scale
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- 2xl: 24px
- pill: 999px

### Shadow System
- soft-sm: 0 4px 12px rgba(0,0,0,0.05)
- soft-md: 0 10px 30px rgba(0,0,0,0.08)
- soft-lg: 0 20px 60px rgba(0,0,0,0.12)

### Spacing Scale (STRICT)
- 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120

---

## 3. Color System (Exact Behavior)

### Primary
- primary-900: #0F172A
- primary-800: #1F3D2B (main brand)
- primary-500: #4ADE80
- primary-300: #A4D4AE

### Neutral
- white: #FFFFFF
- gray-50: #FAFAFA
- gray-100: #F5F5F5
- gray-300: #D1D5DB
- gray-600: #4B5563
- gray-900: #111827

### Overlay
- hero-overlay: rgba(0,0,0,0.35)

---

## 4. Typography System

### Font Family
- Primary: Inter / Poppins
- Fallback: system-ui

### Scale (STRICT)

H1:
- 56px
- weight: 600
- line-height: 1.1

H2:
- 40px
- weight: 600

H3:
- 24px
- weight: 500

Body:
- 16px
- weight: 400
- line-height: 1.6

Small:
- 14px

---

## 5. Layout System

### Container
- max-width: 1280px
- padding-inline: 24px

### Section Spacing
- vertical padding: 80px–120px

### Grid
- desktop: 12 columns
- gap: 24px

---

## 6. COMPONENT LEVEL SPEC

---

## 🔷 Navbar

### Structure
- Left: Logo
- Center: Nav links
- Right: CTA button

### Style
- position: absolute (on hero)
- backdrop: transparent

### Nav Links
- font-size: 14px
- color: white
- hover: opacity 0.7

### CTA Button (Sign Up)
- bg: #A4D4AE
- radius: pill
- padding: 8px 18px

---

## 🔷 Hero Section

### Background
- Full width image
- overlay: rgba(0,0,0,0.35)

### Content Alignment
- left aligned
- vertical center

### Heading
- size: 56px
- color: white
- max-width: 600px

### Subtext
- size: 16px
- opacity: 0.8

---

## 🔷 Search Filter Card

### Container
- background: white
- radius: 24px
- shadow: soft-lg
- padding: 24px

### Layout
- horizontal flex
- gap: 16px

### Fields

Each Field:
- height: 48px
- radius: 12px
- border: 1px solid #E5E7EB
- padding: 0 12px

### Button
- bg: black
- text: white
- radius: pill
- height: 48px
- padding: 0 20px

---

## 🔷 Featured Section (Mixed Cards)

### Layout
- left: large image card
- right: stacked cards

### Large Card
- image full cover
- radius: 20px

### Small Cards
- bg: #F5F5F5
- padding: 20px
- radius: 16px

---

## 🔷 Stats Section

### Layout
- horizontal 4 columns

### Each Stat
- number: 32px bold
- label: 14px gray

### Divider
- thin vertical line

---

## 🔷 Map Section

### Layout
- left: map image
- right: content

### Button
- black pill CTA

---

## 🔷 Property Cards (IMPORTANT)

### Card
- radius: 20px
- overflow: hidden
- shadow: soft-md

### Image
- height: 220px
- object-fit: cover

### Tag (For Sale)
- position: absolute
- bg: white
- radius: pill
- padding: 4px 10px

### Content
- padding: 16px

### Title
- font: 16px–18px
- weight: 500

### Price
- bold

---

## 🔷 FAQ Accordion

### Item
- border-bottom: 1px solid #E5E7EB
- padding: 16px

### Question
- font: 16px
- weight: 500

### Interaction
- expand on click
- smooth height animation

---

## 🔷 Testimonials

### Layout
- left: image
- right: quote card

### Quote Card
- bg: #F5F5F5
- radius: 20px
- padding: 24px

---

## 🔷 CTA Section

### Background
- full image
- overlay dark

### Text
- centered
- white

### Button
- white bg
- black text
- pill

---

## 🔷 Footer

### Layout
- multi-column
- minimal

### Text
- small
- gray

---

## 7. Interaction Rules

- hover scale: 1.02
- transition: 0.3s ease
- no harsh animations

---

## 8. Constraints (VERY IMPORTANT)

- No sharp corners
- No heavy borders
- No bright colors
- Always use soft shadows
- Maintain whitespace