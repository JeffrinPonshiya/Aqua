# AquaTrack Design Guidelines

## Design Approach
**System Selected:** Material Design 3 with modern dashboard aesthetics inspired by Linear and Notion
**Rationale:** Information-dense utility application requiring clear data hierarchy, efficient workflows, and trustworthy visual presentation for institutional use

## Typography System

**Primary Font:** Inter (via Google Fonts CDN)
**Secondary Font:** Roboto Mono (for numerical data and metrics)

**Hierarchy:**
- Hero/Page Titles: text-4xl md:text-5xl font-bold tracking-tight
- Section Headings: text-2xl md:text-3xl font-semibold
- Card/Component Titles: text-lg font-semibold
- Body Text: text-base font-normal leading-relaxed
- Data Labels: text-sm font-medium uppercase tracking-wide
- Metrics/Numbers: text-3xl md:text-4xl font-bold font-mono
- Captions/Helpers: text-xs md:text-sm

## Layout System

**Spacing Units:** Consistent use of Tailwind units 4, 6, 8, 12, 16 for all spacing
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-16
- Card gaps: gap-6
- Grid spacing: gap-4 md:gap-6

**Container Structure:**
- Main dashboard: max-w-7xl mx-auto px-4 md:px-6
- Forms and data entry: max-w-2xl
- Full-width charts: w-full within max-w-7xl containers
- Sidebar (if used): w-64 fixed

**Grid Systems:**
- Dashboard widgets: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Metrics overview: grid-cols-2 md:grid-cols-4
- Reports/Tables: Single column with horizontal scroll on mobile

## Component Library

**Navigation:**
- Top navigation bar with sticky positioning (sticky top-0 z-50)
- Logo left, primary actions right
- Mobile hamburger menu
- Breadcrumb navigation for multi-level sections
- Tab navigation for switching between Daily/Weekly/Monthly views

**Dashboard Widgets:**
- Card-based layout with elevation (shadow-md)
- Rounded corners (rounded-lg to rounded-xl)
- Widget headers with title and action icons
- Metric cards: Large number display with trend indicators (↑↓) and percentage changes
- Usage summary cards: Icon + Title + Current Value + Comparison badge

**Data Visualization:**
- Line charts for trend analysis (usage over time)
- Bar charts for comparative data (weekly/monthly summaries)
- Donut/Pie charts for consumption breakdown by category
- Mini sparklines in metric cards showing quick trends
- Color-coded usage levels (normal/warning/critical ranges)
- Chart legends positioned bottom or right
- Interactive tooltips on hover showing exact values

**Forms & Input:**
- Floating label inputs with clear focus states
- Date picker with calendar dropdown
- Number inputs for water volume with unit labels (liters/gallons)
- Location/Department dropdown selectors
- Primary action buttons: Full width on mobile, auto width on desktop
- Form sections grouped with subtle dividers (border-t)

**Alerts & Notifications:**
- Alert banners at top of dashboard (rounded-lg with icon)
- Inline alert cards in usage list highlighting high consumption days
- Toast notifications for form submissions
- Alert levels: Info, Warning, Critical with corresponding icons
- Dismissible alerts with close button

**Data Tables:**
- Responsive table design with sticky headers
- Sortable columns with sort indicators
- Row hover states for better scanning
- Pagination controls at bottom
- Mobile: Card-based layout transforming table rows into stacked cards
- Action buttons (View/Edit/Delete) aligned right

**Reports Section:**
- Summary stat cards at top (Total Usage, Average Daily, Comparison)
- Tabbed interface for Weekly/Monthly/Quarterly views
- Export button (PDF/CSV) prominently placed
- Date range selector with preset options (Last 7 days, Last 30 days, etc.)
- Comparison view: Side-by-side period comparison

**Conservation Tips:**
- Icon-based tip cards in grid layout
- Category filters (Indoor/Outdoor/General)
- Priority indicators (High impact / Medium impact / Low impact)
- Expandable cards revealing detailed implementation steps
- Progress tracking for implemented suggestions

## Images

**Hero Section:**
- Clean, modern illustration or photograph showing water conservation technology (smart meters, water droplets, sustainable infrastructure)
- Placement: Top of landing/home page, height: h-[400px] md:h-[500px]
- Overlay: Semi-transparent gradient for text readability
- Content on top: Hero headline + brief description + primary CTA (Get Started/Login)
- Buttons on hero: Blurred background (backdrop-blur-sm) with no custom hover states

**Dashboard/App Icons:**
- Use Heroicons throughout for consistency
- Water drop icon for usage metrics
- Chart line icon for analytics
- Bell icon for alerts
- Document icon for reports
- Light bulb icon for conservation tips

**Supporting Imagery:**
- Empty state illustrations for zero data states
- Success confirmation graphics after data submission
- Tutorial/onboarding illustrations if implementing guided setup

## Animation & Interaction

**Minimal, Purpose-Driven Animations:**
- Chart data: Smooth entry animation on load (0.3s ease)
- Card hover: Subtle elevation lift (transform: translateY(-2px))
- Number counters: Animated count-up for large metrics on page load
- Page transitions: Simple fade (0.2s)
- Loading states: Skeleton screens for data-heavy components

**No Animations:**
- Avoid excessive scroll-triggered effects
- No parallax on dashboard views
- No auto-playing carousels

## Accessibility Standards

- Maintain WCAG AA contrast ratios consistently
- Form inputs: Clear labels, error messages, and helper text
- Keyboard navigation: Tab order follows logical flow, visible focus rings
- Screen reader: ARIA labels on charts, data tables properly structured
- Alternative text for all informational graphics
- Touch targets: Minimum 44px × 44px for mobile interactions

## Key Design Principles

1. **Data Clarity First:** Prioritize readability of metrics and charts over decorative elements
2. **Efficient Workflows:** Minimize clicks for daily water usage entry (quick-add form accessible from any page)
3. **Progressive Disclosure:** Show summary data by default, expand for details
4. **Trust & Authority:** Professional, clean aesthetic appropriate for institutional use
5. **Environmental Connection:** Subtle water-themed visual language without being overly literal (droplet motifs used sparingly)
6. **Responsive Excellence:** Mobile-first for field data entry, desktop-optimized for analysis and reporting