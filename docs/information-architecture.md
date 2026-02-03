# MyNursePal Website — Information Architecture

A visual map of the site structure, routes, and how content is grouped for users.

---

## Diagram (Mermaid)

```mermaid
flowchart TB
    Home["🏠 Home /"]

    Home --> Product
    Home --> Organizations
    Home --> Professionals
    Home --> Individuals
    Home --> Company
    Home --> Pricing["Pricing /pricing"]
    Home --> Demo["Request Demo /demo"]
    Home --> Download["Download App /download"]
    Home --> Legal

    Product["📦 Product"] --> P1["Platform /product/platform"]
    Product --> P2["Mobile App /product/mobile-app"]
    Product --> P3["Pro Command Center /product/pro-command-center"]
    Product --> P4["Integrations /product/integrations"]

    Organizations["🏢 For Organizations"] --> O1["Solo Practitioners"]
    Organizations --> O2["Home Care"]
    Organizations --> O3["HCBS"]
    Organizations --> O4["Long-Term Care"]
    Organizations --> O5["Care Organizations"]
    Organizations --> O6["Acute Care at Home"]

    Professionals["👩‍⚕️ For Professionals"] --> PR1["Nurses"]
    Professionals --> PR2["CNAs"]
    Professionals --> PR3["DSS"]
    Professionals --> PR4["Lifestyle Aides"]

    Individuals["👤 For Individuals"] --> I0["Overview /individuals"]
    Individuals --> I1["Chronic Conditions"]
    Individuals --> I2["Wellness & Lifestyle"]

    Company["🏛️ Company"] --> C1["About /company/about"]
    Company --> C2["Contact /company/contact"]

    Legal["📜 Legal"] --> L1["Privacy /legal/privacy"]
    Legal --> L2["Terms /legal/terms"]
    Legal --> L3["Security /legal/security"]

    style Home fill:#0d9488,color:#fff
    style Product fill:#99f6e4
    style Organizations fill:#99f6e4
    style Professionals fill:#fda4af
    style Individuals fill:#99f6e4
    style Company fill:#c7d2fe
    style Legal fill:#e5e7eb
```

*To edit or export: use the same diagram in `docs/information-architecture.mmd` or paste into [Mermaid Live Editor](https://mermaid.live).*

---

## Full site map (routes) (routes = folders under `src/app/`)

```
/
├── page.tsx ............................ Home
│
├── product/ ............................ Product (features)
│   ├── platform/ ....................... Platform Overview
│   ├── mobile-app/ ..................... Mobile App
│   ├── pro-command-center/ ............ Pro Command Center
│   └── integrations/ .................. Integrations
│
├── organizations/ ...................... For Organizations (MyNursePal Pro)
│   ├── solo-practitioners/
│   ├── home-care/
│   ├── hcbs/
│   ├── long-term-care/
│   ├── care-organizations/
│   └── acute-care/
│
├── professionals/ ...................... For Professionals (MyNursePal App)
│   ├── nurses/
│   ├── cnas/
│   ├── dss/
│   └── lifestyle-aides/
│
├── individuals/ ........................ For Individuals (personal health)
│   ├── page.tsx ........................ Individuals overview
│   ├── chronic-conditions/
│   └── wellness/
│
├── company/ ............................ Company
│   ├── about/
│   └── contact/
│
├── pricing/ ............................ Pricing
├── demo/ ............................... Request Demo
├── download/ ........................... Download App
│
└── legal/ .............................. Legal (footer)
    ├── privacy/
    ├── terms/
    └── security/
```

---

## 3. Navigation structure (header)

Header mirrors the main IA with four dropdowns + pricing + CTAs:

| Nav item           | Type     | Children |
|--------------------|----------|----------|
| **Product**        | Dropdown | Platform Overview, Mobile App, Pro Command Center, Integrations |
| **For Organizations** | Dropdown | Solo Practitioners, Home Care, HCBS, Long-Term Care, Care Organizations, Acute Care at Home |
| **For Professionals** | Dropdown | Nurses, CNAs, DSS, Lifestyle Aides |
| **For Individuals**  | Dropdown | Chronic Conditions, Wellness & Lifestyle |
| **Pricing**        | Link     | — |
| **Download App**   | CTA      | → /download |
| **Request Demo**   | CTA      | → /demo |

---

## 4. Footer-only / referenced but not implemented

These appear in the footer config but **do not have a corresponding page** under `src/app/`:

- **Resources:** `/resources/blog`, `/resources/help`, `/resources/community`
- **Company:** `/company/careers`
- **Legal:** `/legal/cookies`

Consider adding these routes when you build those pages, or removing the links from the footer until they exist.

---

## 5. Summary by section

| Section        | Purpose                         | Primary audience        |
|----------------|----------------------------------|-------------------------|
| **Home**       | Entry, value prop, trust         | All                     |
| **Product**    | Features and capabilities       | Evaluators, decision-makers |
| **Organizations** | Pro offering by org type     | Businesses, admins      |
| **Professionals** | App offering by role         | Nurses, CNAs, DSS, aides |
| **Individuals**   | Personal health use cases     | Patients, families      |
| **Company**    | About, contact                  | All                     |
| **Pricing**    | Plans and pricing               | Buyers                  |
| **Demo / Download** | Conversion actions         | Leads, app users        |
| **Legal**      | Policies and compliance         | All (footer)            |

---

---

*Generated from the MyNursePal website codebase. Update this doc when you add or remove routes or nav items.*
