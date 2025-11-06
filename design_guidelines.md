# Design Guidelines: ESL Teaching Programs Platform for South African Teachers

## Design Approach: Clean Information Architecture

**System**: Material Design principles with educational platform influences (similar to government program sites and platforms like Khan Academy, Coursera for clarity)

**Core Philosophy**: Prioritize information accessibility, scanability, and user confidence through clear hierarchy and organized content presentation.

---

## Typography System

**Primary Font**: Inter (Google Fonts)
**Secondary Font**: IBM Plex Sans (for tables/data)

**Hierarchy**:
- Hero headlines: text-4xl to text-5xl, font-bold
- Section headers: text-3xl, font-semibold  
- Subsection headers: text-2xl, font-semibold
- Body text: text-base to text-lg, font-normal
- Small labels/captions: text-sm, font-medium

---

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Container max-width: max-w-6xl for content, max-w-7xl for full sections

**Grid Strategy**:
- Comparison sections: 2-column grid (EPIK vs JET) on desktop, stack on mobile
- Requirement cards: 3-column on desktop, single column mobile
- Document checklists: 2-column layout with checkboxes

---

## Component Library

### Navigation
- Sticky top navigation with program switcher (EPIK/JET tabs)
- Clear section anchors (Requirements, Timeline, Documents, Application Process)
- Mobile: Hamburger menu with full-screen overlay

### Hero Section
- **Image**: Professional classroom photo or teachers with students (Asian setting)
- Clean overlay with primary headline and two CTA buttons (side-by-side)
- Breadcrumb-style program indicator

### Information Cards
- Elevated cards with subtle shadows (shadow-md)
- Icon + title + description format
- Border-left accent for important South Africa-specific requirements
- Expandable/collapsible sections for detailed requirements

### Timeline Components
- Horizontal timeline for desktop (months progression)
- Vertical timeline for mobile
- Visual indicators for deadlines and key milestones
- Color-coded by program (EPIK/JET distinction)

### Comparison Tables
- Clean bordered tables with alternating row backgrounds
- Sticky headers for long tables
- Highlight cells for South Africa-specific requirements
- Responsive: Stack table rows on mobile with labels

### Document Checklists
- Interactive checkboxes (for user tracking - localStorage)
- Document name + description + status indicator
- Download/resource links where applicable
- Group by application phase (Initial, Post-Interview, Final)

### Call-to-Action Sections
- Two-button layout: "Apply to EPIK" and "Apply to JET"
- Secondary actions: "Download Checklist PDF", "Contact Us"
- Email contact and resource links clearly displayed

---

## Content Sections Structure

1. **Hero**: Overview of teaching opportunities with image
2. **Program Overview**: Side-by-side EPIK/JET quick facts
3. **Eligibility & Requirements**: Expandable cards with SA-specific callouts
4. **Timeline Comparison**: Interactive timeline showing both programs
5. **Required Documents**: Comprehensive checklist with phased approach
6. **Application Process**: Step-by-step guides (tabbed or accordion)
7. **Salary & Benefits**: Comparison table format
8. **South Africa Specifics**: Dedicated section (SAQA, DIRCO, Embassy processes)
9. **Resources & FAQ**: Links to official sites, alumni networks, agencies
10. **Contact/CTA**: Final application encouragement with support options

---

## Visual Patterns

**Iconography**: Material Icons (via CDN) for consistency
- Document icons for checklist items
- Calendar icons for timeline
- Location pins for country-specific info
- Check/alert icons for requirements

**Emphasis Elements**:
- Colored left borders (border-l-4) for callout boxes
- Badge components for "SA-Specific" tags
- Alert-style boxes for critical deadline information

**Interactive States**:
- Subtle hover effects on cards (transform scale-102)
- Active tab indicators with underline
- Checkbox animations for checklists

---

## Images

**Hero Image**: Professional photo of diverse ESL teachers in Asian classroom setting or cultural landmark (Seoul/Tokyo skyline). Full-width, height ~60vh, with gradient overlay for text readability.

**Section Images**: 
- EPIK section: Korean cultural elements (optional decorative)
- JET section: Japanese cultural elements (optional decorative)
- Keep minimal - prioritize information over decoration

**Buttons on Images**: Use backdrop-blur-md with semi-transparent backgrounds for CTAs overlaying hero image.

---

## Accessibility & Responsiveness

- Maintain WCAG AA contrast ratios throughout
- Clear focus states on all interactive elements
- Semantic HTML structure for screen readers
- Mobile-first responsive breakpoints (sm, md, lg, xl)
- Touch-friendly tap targets (min 44px) for mobile