# InnerPageHeader Component Implementation

## Overview

A reusable inner page header/layout component that provides a consistent header structure for inner pages with:
- Back button on the left (with router.back() fallback)
- Optional title text next to the back button
- Optional actions slot on the right side
- Children content area below the header

## Design Structure Analysis

Based on the Figma design (node-id: 193-2083):

### Layout Structure
- **Left Block**: Back button (rounded pill, light grey background) + Title (dark blue, bold, large)
- **Right Block**: Actions slot (optional, typically contains buttons)
- **Content Area**: Flexible children rendering below the header

### Design Specifications
- **Back Button**: 
  - Rounded pill shape (rounded-full)
  - Light grey background (neutral-100: #f5f5f5)
  - Dark grey chevron-left icon (neutral-700)
  - Hover/active states with transitions
  - Focus ring for accessibility
  
- **Title**:
  - Dark blue text (primary-950)
  - Bold font weight
  - Large text size (text-xl md:text-2xl)
  
- **Actions Slot**:
  - Right-aligned
  - Flexible content (buttons, dropdowns, etc.)
  - Proper spacing from left block

- **Responsive**:
  - Mobile-first approach
  - Smaller sizes on mobile, larger on desktop
  - Proper spacing adjustments

## Component API

### Props

```typescript
interface InnerPageHeaderProps {
  /** Optional title text displayed next to the back button */
  title?: string;
  /** Optional callback function for back button. If not provided, uses router.back() */
  onBack?: () => void;
  /** Optional React node(s) to render in the right-side actions area */
  actions?: React.ReactNode;
  /** Page content to render below the header */
  children: React.ReactNode;
  /** Optional additional className for the root element */
  className?: string;
}
```

### Usage Examples

#### With Title and Actions
```tsx
<InnerPageHeader
  title="Dashboard"
  actions={
    <Button
      label="MANAGE THIS COURSE"
      variant="filled"
      tone="primary"
      shape="rounded"
      size="md"
    />
  }
>
  <div>Page content here</div>
</InnerPageHeader>
```

#### With Title Only (No Actions)
```tsx
<InnerPageHeader title="Settings">
  <div>Page content here</div>
</InnerPageHeader>
```

#### With Custom Back Handler
```tsx
<InnerPageHeader
  title="Edit Course"
  onBack={() => router.push('/courses')}
  actions={<Button label="Save" />}
>
  <div>Edit form content</div>
</InnerPageHeader>
```

## File Structure

```
components/layout/InnerPageHeader/
├── index.tsx                    # Main component
├── inner-page-header.tv.ts      # Tailwind-variants styling
└── IMPLEMENTATION.md            # This file
```

## Styling Approach

- Uses `tailwind-variants` (tv) for component styling
- Follows project patterns with `.tv.ts` files
- Responsive design with mobile-first breakpoints
- Proper focus states for accessibility
- Smooth transitions for interactive elements

## Accessibility

- Back button includes `aria-label` for screen readers
- Focus states with visible focus rings
- Semantic HTML (`<header>`, `<button>`, `<h1>`)
- Keyboard navigation support

## Integration

The component is exported from `components/layout/index.ts` and can be imported as:

```tsx
import { InnerPageHeader } from "@/components/layout";
```

## Examples on Course Page

The component is demonstrated on the Course page (`app/(main)/course/[id]/page.tsx`) in the right column with:
1. Example with actions (showing "MANAGE THIS COURSE" button)
2. Example without actions (showing title only)
