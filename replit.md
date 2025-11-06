# Teach in Korea & Japan - ESL Guide for South Africans

## Overview
A comprehensive informational website for South African teachers who want to teach English in South Korea (EPIK Program) or Japan (JET Programme). The site provides detailed requirements, timelines, documents needed, and step-by-step application guidance specifically tailored for South African applicants.

## Purpose
Help South African ESL teachers navigate the application process for two prestigious teaching programs:
- **EPIK (English Program in Korea)** - South Korea
- **JET (Japan Exchange and Teaching Programme)** - Japan

## Key Features

### Content Sections
1. **Hero Section** - Overview with quick navigation to EPIK or JET sections
2. **Program Overview** - Side-by-side comparison cards for quick facts
3. **EPIK Section** - Detailed South Korea program information including:
   - General and SA-specific requirements
   - Application timeline (Spring & Fall intakes)
   - Salary & benefits
   - Step-by-step application process
4. **JET Section** - Detailed Japan program information including:
   - General and preferred qualifications
   - Annual application timeline
   - Embassy submission requirements for SA
   - Salary & benefits
   - Step-by-step application process
5. **Comparison Table** - Complete side-by-side feature comparison
6. **Resources** - Official links, agencies, alumni networks, and support

### South Africa-Specific Information
- **EPIK**: Proof of English-medium education from Grade 7+, SAQA verification, DIRCO notarization
- **JET**: ALT position only, Embassy submission in Pretoria, in-person interviews in SA

## Project Architecture

### Frontend
- React with TypeScript
- Wouter for routing
- Tailwind CSS for styling
- Shadcn UI components
- Responsive design (mobile-first)
- Smooth scroll navigation
- Sticky navigation header

### Backend
- Express.js server
- Static informational site (no database needed for current MVP)
- Vite dev server integration

### Design System
- **Colors**: Professional blue primary color with warm orange accent
- **Typography**: Inter (sans), IBM Plex Mono/Sans
- **Components**: Cards, Accordions, Badges, Alerts, Buttons
- **Spacing**: Consistent padding and margins (6, 8, 12, 16, 20, 24)
- **Accessibility**: High contrast ratios, semantic HTML

## File Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Hero.tsx - Hero section with CTA buttons
│   │   ├── Navigation.tsx - Sticky navigation with mobile menu
│   │   ├── ProgramOverview.tsx - Quick comparison cards
│   │   ├── EPIKSection.tsx - Complete EPIK program details
│   │   ├── JETSection.tsx - Complete JET programme details
│   │   ├── ComparisonTable.tsx - Side-by-side feature comparison
│   │   ├── Resources.tsx - Links and support resources
│   │   └── Footer.tsx - Footer with disclaimer
│   ├── pages/
│   │   ├── Home.tsx - Main landing page
│   │   └── not-found.tsx - 404 page
│   ├── App.tsx - Main app component
│   └── index.css - Global styles and design tokens
├── index.html - HTML entry point with SEO meta tags
shared/
└── schema.ts - TypeScript interfaces for program data
```

## Data Sources
All program information compiled from:
- Official EPIK website (epik.go.kr)
- Official JET Programme website (jetprogramme.org)
- Japanese Embassy in South Africa website
- Current 2025/2026 application cycle information (as of November 2025)

## Important Notes
- This is an informational guide, not affiliated with EPIK or JET
- Users should always verify current requirements with official sources
- Application deadlines and requirements may change
- SA-specific documentation processes can take considerable time

## Recent Changes (November 2025)
- Initial build with complete EPIK and JET program information
- Comprehensive SA-specific requirements documented
- Mobile-responsive design implemented
- Smooth scroll navigation with sticky header
- SEO optimization with meta tags

## User Preferences
- Professional, clean design suitable for educational/governmental program information
- Focus on South African applicants (specific documentation requirements highlighted)
- Easy navigation between program sections
- Comprehensive but scannable information architecture
