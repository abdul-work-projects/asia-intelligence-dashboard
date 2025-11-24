# 📄 Product Requirements Document (PRD)

---

# 1. PURPOSE & OVERVIEW

The goal is to build a **front-end MVP dashboard** used by enterprise clients to assess regulatory, political, labor, and sanctions risk across Asia.

This MVP **does not use a real backend**. All data will be provided as **static or mocked JSON**, but the front-end must be structured so that a Python/Node backend can be integrated later with minimal refactoring.

The output is a “tight-but-real” console based on an existing Blink prototype. The MVP should feel production-ready in spacing, responsiveness, interactions, and componentization.

The dashboard is data-dense, designed for analysts, not consumers.

---

# 2. TARGET USERS

### **Primary User**

**Enterprise Intelligence Analyst / Researcher**
Needs to:

- View entities (companies, organizations, individuals) and their risk scores
- Read analyst briefs
- Review forward signals and macro-trends
- Browse alerts and watchlists
- Review country risk narratives
- Access field notes and reports

### **Secondary User**

**Internal Administrator / Editor**
Needs to:

- Add/edit entities
- Add/edit alerts
- Add/edit field notes

### **User Roles (MVP)**

1. **Analyst**

   - Full dashboard read access
   - Cannot edit or add items

2. **Admin**

   - Full read + write access
   - Access to admin tools

---

# 3. HIGH-LEVEL FEATURES

The MVP includes:

1. **Home / Intelligence Console**
2. **Alerts & Watchlists**
3. **Countries Overview**
4. **Field Notes Library**
5. **Authentication + Roles**
6. **Lightweight Admin Tools**

Each is detailed in the next section.

---

# 4. FEATURE REQUIREMENTS

---

## 4.1 HOME / INTELLIGENCE CONSOLE

The home view is a multi-section dashboard showing entity-level and macro-level insights.

---

### **4.1.1 Portfolio Table**

A sortable, filterable table of tracked entities.

**Columns (MVP):**

- Entity Name
- Country
- Entity Type (e.g., Company / Person / NGO)
- Risk Score (numeric + color band)
- Badges (e.g., “Watchlist”, “Under Review”, “Sanctioned”)
- Last Updated Date

**Functional Requirements**

- Clicking a row opens **Entity Drawer**
- Sort by any column
- Filter by country, score range, type
- Desktop-first layout

---

### **4.1.2 Entity Drawer (Core Interactive Component)**

When an entity is selected, a slide-in drawer from the right appears.

**Sections:**

- Header

  - Entity name
  - Country
  - Type
  - Tags / Badges

- Risk Summary

  - Score
  - Trend indicator (e.g., up/down arrow)

- Narrative Summary

  - 3–5 sentence brief

- Key Drivers

  - Bullet points of major risk factors

- Related Alerts

  - List of recent alerts with severity
  - Clicking alert opens alert drawer (shared with Alerts section)

- Related Countries / Themes

  - Clickable chips to navigate

**Functional Requirements**

- Modal/drawer must support deep linking (URL parameter like `/entity/[id]`)
- Responsive behavior on tablet/mobile

---

### **4.1.3 Analyst Brief Panel**

A card panel showing the latest or most relevant analyst summary.

**Includes:**

- Title
- 1–2 paragraph narrative
- “Read more” expansion

---

### **4.1.4 Forward Signals Section**

A small card/list showing predictive trend indicators.

Data items:

- Signal title
- Short description
- Direction indicator (Up/Down/Flat)
- Confidence score (optional)

---

### **4.1.5 Macro Drift Mini-Visualization**

A minimal sparkline or trend chart.

**MVP Implementation**

- Use a small library (Recharts or Nivo)
- Static or mocked data
- Displays 12-month risk trend

---

### **4.1.6 Country & Theme Tiles**

Grid of 6–12 tiles.

Each tile includes:

- Country/Theme name
- Risk rating
- 1–2 sentence micro-narrative
- Clicking opens **Country Drawer**

---

---

## 4.2 ALERTS & WATCHLISTS

---

### **4.2.1 Alerts Feed**

A chronological list or table of alerts.

Each alert card includes:

- Title
- Severity tag (Low / Medium / High / Critical)
- Country
- Associated entity (if any)
- Date
- Short summary

**Functional**

- Filter by severity
- Filter by country
- Clicking alert opens the **Alert Drawer**

---

### **4.2.2 Watchlist Flagging**

Users can mark an entity or alert as “watchlisted.”

**Functional Requirements**

- Toggle watchlist icon (star or flag)
- Watchlist changes stored in local state (Zustand/React Query)
- Persisted to localStorage for demo (MVP)

---

### **4.2.3 Alert → Drawer Linking**

Alerts must open in a drawer that includes:

- Full summary
- Severity + metadata
- Linked entity
- Linked country
- Related alerts
- Add to watchlist

---

---

## 4.3 COUNTRIES OVERVIEW

---

### **4.3.1 Country Tile Grid**

Grid layout with:

- Flag icon
- Country name
- Short risk summary
- Clicking opens **Country Drawer**

---

### **4.3.2 Country Drawer**

Slide-in drawer similar to entity drawer.

Includes:

- Country name
- Short narrative “state of play”
- Sector risks summary
- Trend sparkline
- Key recent alerts

---

---

## 4.4 FIELD NOTES LIBRARY

---

### **4.4.1 Card Grid**

A simple card-based grid of articles.

Card elements:

- Title
- Thumbnail (optional)
- Short excerpt
- Tags
- Date

Filtering:

- By tag
- By country

---

### **4.4.2 Individual Article View**

Simple article page with:

- Title
- Date
- Author (optional)
- Full markdown-like content
- “Back to Library” link

---

---

## 4.5 AUTHENTICATION + ROLES

Authentication is light for MVP.

---

### **4.5.1 Login**

- Email + password
- Client-side validation
- Use mocked login API (static JSON)
- On login success:

  - store JWT-like token in localStorage

---

### **4.5.2 Role Management**

Two roles: **Analyst** and **Admin**

**Analyst**

- Full read-only access
- Cannot view admin tools

**Admin**

- Access Admin Tools section
- Edit/add entities, alerts, articles

Enforced client-side with role in session.

---

### **4.5.3 Settings Page**

Includes:

- Update name
- Update email
- Sign out button
  (No backend persistence required.)

---

---

## 4.6 LIGHTWEIGHT ADMIN TOOLS

Simple CRUD-like UI screens.
All data saved to mock data stores (Zustand or local JSON).

---

### **4.6.1 Add/Edit Entities**

Form fields:

- Name
- Type
- Country
- Score
- Tags
- Narrative summary
- Risk drivers (list)

Validation:

- Required name
- Score 0–100

---

### **4.6.2 Add/Edit Field Notes**

Form fields:

- Title
- Content (WYSIWYG or Markdown input)
- Tags
- Country
- Date

---

### **4.6.3 Add/Edit Alerts**

Form fields:

- Title
- Severity
- Summary
- Linked entity
- Linked country
- Date

---

# 5. NON-FUNCTIONAL REQUIREMENTS

---

## 5.1 Front-End Stack

- **Next.js (v13+ with App Router)**
- **React**
- **TypeScript**
- **Tailwind CSS** or **Chakra UI**
- **Zustand** or **React Query** for state
- **Recharts/Nivo** for mini-visualizations

---

## 5.2 Performance

- Tables should virtualize lists if >500 items (MVP optional)
- Lazy-load drawers
- Debounced search/filter

---

## 5.3 UX/UI

- Modern UI that looks clean with smooth animations
- High spacing / density awareness
- Desktop-first, responsive down to tablet
- Keep mobile to basic readability (not required to optimize)

---

## 5.4 Accessibility (Minimal)

- Semantic HTML in tables/cards
- Accessible color contrast
- Keyboard navigation for drawers

---

## 5.5 Code Organization

- Use feature-based folder structure:

  ```
  /features
    /entities
    /alerts
    /countries
    /field-notes
    /auth
    /admin
  /components
  /lib
  /data (mock JSON)
  ```

- Reusable component architecture
- Centralized types under `/types`

---

# 6. DATA STRUCTURES (Mock JSON Spec)

Below is the expected shape for all mocked JSON.

### **Entity**

```ts
{
  id: string,
  name: string,
  type: "Company" | "Person" | "NGO",
  country: string,
  score: number,
  badges: string[],
  narrative: string,
  drivers: string[],
  relatedAlerts: string[]
}
```

### **Alert**

```ts
{
  id: string,
  title: string,
  severity: "Low" | "Medium" | "High" | "Critical",
  summary: string,
  entityId?: string,
  country: string,
  date: string,
  tags?: string[]
}
```

### **Country**

```ts
{
  code: string,
  name: string,
  summary: string,
  riskScore: number,
  narrative: string,
  trend: number[],
  relatedAlerts: string[]
}
```

### **Field Note**

```ts
{
  id: string,
  title: string,
  excerpt: string,
  content: string,
  tags: string[],
  country: string,
  date: string
}
```

### **User**

```ts
{
  email: string,
  role: "Analyst" | "Admin"
}
```

---

# 7. ROUTING STRUCTURE (Next.js App Router)

```
/login
/
/alerts
/countries
/field-notes
/field-notes/[id]
/admin
  /entities
  /entities/[id]
  /alerts
  /alerts/[id]
  /field-notes
  /field-notes/[id]
/settings
```

Drawers use query params, e.g.:

```
/?entity=123
/alerts?alert=456
/countries?country=jp
```

---

# 8. MVP COMPLETION CRITERIA

The MVP is complete when:

✔ All screens from Blink prototype are implemented
✔ Drawers function and deep link correctly
✔ Mocked data populates all components
✔ Role-based UI is enforced
✔ Admin tools can create/update/delete items in memory
✔ Application visually matches the prototype
✔ No major UI/UX bugs in navigation or drawers
✔ Code is clean, modular, typed, and structured for API integration

---
