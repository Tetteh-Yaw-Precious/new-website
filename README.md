# MyNursePal Website

A modern, responsive marketing website for MyNursePal - a comprehensive care coordination platform for nurses, care teams, and care organizations.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Outfit (display) + DM Sans (body)
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── pricing/           # Pricing page
│   ├── demo/              # Demo request page
│   ├── download/          # App download page
│   ├── product/           # Product pages
│   │   ├── platform/      # Platform overview
│   │   ├── mobile-app/    # Mobile app details
│   │   ├── pro-command-center/  # Pro dashboard
│   │   └── integrations/  # Integrations info
│   ├── solutions/         # Solution pages
│   │   ├── nurses/        # For individual nurses
│   │   ├── care-teams/    # For care teams
│   │   └── organizations/ # For enterprises
│   ├── company/           # Company pages
│   │   ├── about/         # About us
│   │   └── contact/       # Contact form
│   └── legal/             # Legal pages
│       ├── privacy/       # Privacy policy
│       ├── terms/         # Terms of service
│       └── security/      # Data & security
├── components/
│   ├── layout/            # Header, Footer
│   ├── ui/                # Reusable UI components
│   └── home/              # Landing page sections
```

## Pages Overview

### Landing Page (/)
- Hero with dual CTA (Demo + Download)
- Problem Statement section
- Who We Serve (audience selector)
- Platform Overview
- Trust Signals & Testimonials

### Product Pages
- **Platform Overview** - Ecosystem view of all components
- **Mobile App** - Features for individual nurses
- **Pro Command Center** - Dashboard for organizations
- **Integrations** - EHR, payroll, and API connections

### Solutions Pages
- **For Nurses** - Individual practitioners
- **For Care Teams** - Home care & long-term care
- **For Organizations** - Enterprise features

### Other Pages
- **Pricing** - Plan comparison
- **Demo** - Request demo form
- **Download** - App store links
- **About** - Company story
- **Contact** - Contact form
- **Legal** - Privacy, Terms, Security

## Design System

### Colors
- **Primary (Teal):** Trust, care, medical
- **Accent (Coral):** Warmth, human touch
- **Navy:** Text and dark elements
- **Cream:** Soft backgrounds

### Components
- `Button` - Primary, secondary, outline, ghost variants
- `Badge` - Status and category labels
- `Card` - Content containers
- `SectionHeading` - Consistent section headers

## Customization

### Adding New Pages
1. Create folder in `src/app/`
2. Add `page.tsx` with your content
3. Update navigation in `Header.tsx` and `Footer.tsx`

### Updating Content
Most content is directly in page components. For a CMS-driven approach, consider:
- Sanity
- Contentful
- MDX for blog posts

## Deployment

Optimized for Vercel deployment:

```bash
# Deploy to Vercel
vercel
```

Or build and deploy to any Node.js hosting:

```bash
npm run build
npm start
```

## License

Proprietary - MyNursePal
