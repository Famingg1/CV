# MotivAI Design Guidelines

## Design Approach

**Selected Approach**: Hybrid Reference + Design System
- **Primary References**: Linear (clean interfaces, modern typography), Notion (comfortable editing experience), Grammarly (AI assistance patterns)
- **Supporting System**: Tailwind CSS utilities with custom design tokens
- **Design Philosophy**: "Modern Comfort" - professional credibility meets playful approachability, reducing job application anxiety through delightful interactions

## Core Design Elements

### A. Typography

**Font Families**:
- Primary: Inter (all weights via Google Fonts CDN)
- Headings: Inter Bold (font-bold)
- Body: Inter Regular (font-normal)
- UI Elements: Inter Medium (font-medium)

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl font-bold
- Section Headers: text-3xl md:text-4xl font-bold
- Subsection Headers: text-2xl font-semibold
- Body Large: text-lg
- Body Default: text-base
- Body Small: text-sm
- Captions: text-xs

**Hierarchy Application**:
- Landing page hero: Large, bold statements with breathing room
- Dashboard headers: Clear section identification
- Editor interface: Readable at document-creation scale
- Chat messages: Distinct AI vs user styling

### B. Layout System

**Spacing Primitives**: 
Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** consistently
- Tight spacing: space-y-2, gap-2
- Standard spacing: space-y-4, gap-4, p-4
- Section padding: py-12 md:py-20 lg:py-24
- Large separations: mb-16, mt-20

**Grid Structures**:
- Landing template gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Dashboard document list: grid-cols-1 lg:grid-cols-2
- Feature sections: grid-cols-1 md:grid-cols-2 (max 2 columns for readability)

**Container Widths**:
- Landing page: max-w-7xl mx-auto
- Dashboard: max-w-full (with internal constraints)
- Editor panels: 50/50 split on lg+, stacked on mobile
- Forms: max-w-md

### C. Color System

**Primary Palette**:
- Primary Purple: #8B5CF6 (buttons, links, active states, accents)
- Secondary Pink: #F472B6 (secondary CTAs, highlights, playful touches)
- Success Green: #10B981 (confirmations, success states)
- Warning Amber: #F59E0B (alerts, important notices)
- Error Red: #EF4444 (errors, deletions)

**Neutrals**:
- Background: #F9FAFB (main app background)
- Surface: #FFFFFF (cards, panels, modals)
- Border Light: #E5E7EB
- Border Default: #D1D5DB
- Text Primary: #1F2937
- Text Secondary: #6B7280
- Text Muted: #9CA3AF

**Dynamic Brand Colors**:
- User-selected company brand colors applied to document templates
- Color picker integration for custom hex values
- Fallback to primary purple when no brand color selected

### D. Component Library

**Buttons**:
- Primary: bg-purple-600 hover:bg-purple-700, rounded-lg, px-6 py-3, shadow-sm
- Secondary: bg-pink-500 hover:bg-pink-600, same dimensions
- Ghost: text-purple-600 hover:bg-purple-50
- Sizes: Small (px-4 py-2 text-sm), Default (px-6 py-3), Large (px-8 py-4 text-lg)
- Disabled state: opacity-50 cursor-not-allowed

**Input Fields**:
- Default: border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200
- Rounded: rounded-lg
- Padding: px-4 py-2.5
- Textarea: min-h-32 for vacancy input, min-h-48 for larger content
- File upload: Dashed border, drag-and-drop zone with hover state
- Color picker: Integrated hex input + visual picker side-by-side

**Cards**:
- Template preview cards: Rounded-xl, shadow-md, hover:shadow-xl transition
- Document cards: bg-white rounded-lg p-6 border border-gray-200
- Chat message bubbles: User (bg-purple-100, rounded-2xl, self-end), AI (bg-gray-100, rounded-2xl, self-start)

**Navigation**:
- Dashboard sidebar: Fixed, bg-white, border-r, w-64 on desktop
- Top bar: Sticky header with logo left, user menu right
- Breadcrumbs: text-sm with "/" separators

**Modals & Overlays**:
- Modal backdrop: bg-black/50
- Modal panel: max-w-2xl, rounded-2xl, shadow-2xl
- Slide-over panels: For settings, w-96 from right edge

**Data Display**:
- Tables: Alternating row backgrounds (even:bg-gray-50)
- Lists: Clear dividers with py-4 spacing
- Stats: Large numbers (text-4xl font-bold) with labels below
- Tags/Badges: Rounded-full, px-3 py-1, text-xs, colored backgrounds

### E. Page-Specific Layouts

**Landing Page**:
- Hero: Full viewport (min-h-screen), centered content, large headline, dual CTA buttons
- Hero Image: Abstract illustration of CV/document creation (top-right corner, 40% width, subtle parallax)
- Template Gallery: 6 cards in responsive grid, hover preview expansion
- Features: 3-column grid (2-col on tablet, stack on mobile), icon + title + description
- Social Proof: Centered testimonials with avatar, name, role
- Final CTA: Purple gradient background, white text, large prominent section

**Dashboard**:
- Left sidebar: Logo top, navigation menu, user profile bottom
- Main area: Header with "My Documents" + "New Document" button
- Document grid: Cards showing document type badge, company name, date, preview thumbnail
- Empty state: Illustration + "Create your first document" CTA

**Editor Interface**:
- Split-screen: 50/50 on lg+, stacked on mobile/tablet
- Left panel sections: Sticky headers for each input section
- Job vacancy textarea: Prominent, large, with character count
- Chat interface: Fixed height (h-96), scrollable message area, input at bottom
- Right panel: Live preview in iframe-style container, scrollable
- Top toolbar: Template dropdown, export button (prominent purple), document type tabs

**Authentication Pages**:
- Centered card (max-w-md)
- Logo at top
- Form with generous spacing (space-y-6)
- Social login buttons with icons
- Link to alternate action (login ↔ register)

### F. Interactions & Microanimations

**Minimal Animation Strategy**:
- Smooth transitions on interactive elements: transition-all duration-200
- Hover states: Subtle scale (hover:scale-105) on cards, shadow elevation on buttons
- Loading states: Simple spinner (animate-spin) in purple
- Page transitions: Fade in content (fade-in-up utility)
- Chat messages: Slide in from appropriate side
- **NO** complex scroll animations, parallax (except subtle hero), or distracting effects

**Feedback Patterns**:
- Success: Green toast notification (top-right)
- Error: Red toast with icon
- Processing: Purple progress bar or spinner
- Auto-save indicator: "Saving..." → "Saved" with checkmark

## Images

**Hero Section**: 
- Large abstract illustration (illustration style, not photo) showing floating CV pages, checkmarks, and AI sparkles
- Position: Right 40% of hero, subtle diagonal angle
- Style: Purple/pink gradient accents matching brand colors
- Purpose: Visual interest without overwhelming the value proposition

**Template Preview Cards**:
- Each template shows realistic CV/letter preview screenshot
- Hover: Slight zoom and shadow elevation
- Include visual variety across templates (different layouts visible)

**Empty States**:
- Friendly illustrations for "No documents yet" and similar states
- Simple, line-art style in purple tones
- Encouraging tone ("Let's create your first document!")

**Profile/Avatar**:
- User initials in colored circles when no photo uploaded
- Support for uploaded profile pictures (rounded-full)

## Accessibility & Polish

- Focus rings: ring-2 ring-purple-500 ring-offset-2 on all interactive elements
- Sufficient color contrast (WCAG AA minimum)
- Keyboard navigation: Clear focus states, logical tab order
- Screen reader labels: Proper aria-labels for icon buttons
- Error states: Both color and icon indicators
- Loading states: Skeleton loaders for content areas

## Responsive Breakpoints

- Mobile: < 640px (stack everything, full-width CTAs)
- Tablet: 640px - 1024px (2-column layouts, sidebar collapses)
- Desktop: > 1024px (full split-screen editor, multi-column grids)