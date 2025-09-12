# Subtaskr UI Component Library

A comprehensive base component library built for Subtaskr, featuring hardened UI primitives that follow the design system guidelines and accessibility standards.

## 🎨 Design System

This component library is built on top of:
- **shadcn/ui** - Base component primitives
- **Lucide React** - Icon library
- **Tailwind CSS** - Styling with Subtaskr's design tokens
- **Radix UI** - Accessible component primitives

## 📦 Components

### Button
A versatile button component with multiple variants and sizes.

```tsx
import { Button } from '@/components/ui'

<Button variant="primary" size="default">
  Click me
</Button>
```

**Variants:** `primary`, `secondary`, `destructive`, `ghost`, `outline`, `link`
**Sizes:** `sm`, `default`, `lg`, `icon`, `icon-sm`, `icon-lg`
**Features:** Loading states, left/right icons, disabled states

### Input
Enhanced input component with validation states and icon support.

```tsx
import { Input } from '@/components/ui'

<Input 
  placeholder="Enter text..."
  leftIcon={<Search className="h-4 w-4" />}
  errorMessage="This field is required"
/>
```

**Variants:** `default`, `error`, `warning`, `success`
**Sizes:** `sm`, `default`, `lg`
**Features:** Left/right icons, helper text, validation messages

### Textarea
Textarea component with the same features as Input.

```tsx
import { Textarea } from '@/components/ui'

<Textarea 
  placeholder="Enter description..."
  resize={true}
  helperText="Optional description"
/>
```

### Card
Flexible card component with header, content, and footer slots.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui'

<Card variant="elevated" padding="default">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Variants:** `default`, `elevated`, `outlined`, `filled`
**Padding:** `none`, `sm`, `default`, `lg`

### Badge
Status and label badges with icon support.

```tsx
import { Badge } from '@/components/ui'

<Badge variant="success" leftIcon={<Check className="h-3 w-3" />}>
  Active
</Badge>
```

**Variants:** `default`, `secondary`, `destructive`, `warning`, `success`, `outline`, `ghost`, `pro`
**Sizes:** `sm`, `default`, `lg`

### Select
Enhanced select component with keyboard navigation and validation states.

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui'

<Select>
  <SelectTrigger leftIcon={<Search className="h-4 w-4" />}>
    <SelectValue placeholder="Select option..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Dialog
Modal dialog component with proper ARIA and focus management.

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui'

<Dialog>
  <DialogContent size="md">
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    <p>Dialog content goes here</p>
  </DialogContent>
</Dialog>
```

**Sizes:** `sm`, `default`, `md`, `lg`, `xl`, `full`

### Tooltip
Accessible tooltip component with keyboard support.

```tsx
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui'

<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="ghost">Hover me</Button>
  </TooltipTrigger>
  <TooltipContent variant="default">
    <p>Tooltip content</p>
  </TooltipContent>
</Tooltip>
```

**Variants:** `default`, `accent`, `destructive`, `warning`, `success`
**Sizes:** `sm`, `default`, `lg`

### Alert
Alert component for notifications and status messages.

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui'

<Alert variant="success" dismissible onDismiss={() => console.log('Dismissed')}>
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>Your changes have been saved.</AlertDescription>
</Alert>
```

**Variants:** `default`, `destructive`, `warning`, `success`, `info`
**Features:** Dismissible, icon support, custom actions

## 🎯 Design Tokens

All components use Subtaskr's design tokens for consistent styling:

- **Colors:** Primary, secondary, neutral, success, warning, destructive ramps
- **Spacing:** 4pt base scale (4px, 8px, 12px, 16px, etc.)
- **Typography:** Plus Jakarta Sans (headings), Inter (body), Cascadia Code (mono)
- **Shadows:** 5 elevation levels with subtle shadows
- **Radius:** 6px, 10px, 14px, 18px, 24px, full
- **Motion:** Standard and emphasized easing curves

## ♿ Accessibility

All components follow WCAG 2.2 AA standards:

- **Keyboard Navigation:** Full keyboard support with proper tab order
- **Focus Management:** Visible focus indicators and focus trapping in modals
- **ARIA Labels:** Proper ARIA attributes and roles
- **Screen Readers:** Semantic HTML and descriptive text
- **Color Contrast:** Meets minimum contrast ratios
- **Reduced Motion:** Respects `prefers-reduced-motion`

## 🚀 Usage

### Installation
Components are already installed and configured in the project.

### Import
```tsx
// Import individual components
import { Button, Input, Card } from '@/components/ui'

// Or import from the index file
import { Button, Input, Card } from '@/components/ui/index'
```

### Storybook
View all components and their variants in Storybook:

```bash
npm run storybook
```

## 🔧 Development

### Adding New Components
1. Create the component file in `src/components/ui/`
2. Follow the existing patterns for variants and props
3. Add TypeScript interfaces with proper prop types
4. Include accessibility features (ARIA, keyboard navigation)
5. Add Storybook stories in `stories/ui/`
6. Export from `src/components/ui/index.ts`

### Component Structure
```tsx
// Component with variants
const componentVariants = cva(
  "base-classes",
  {
    variants: {
      variant: { /* variants */ },
      size: { /* sizes */ }
    },
    defaultVariants: { /* defaults */ }
  }
)

export interface ComponentProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof componentVariants> {
  // Additional props
}

const Component = React.forwardRef<HTMLElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <element
        ref={ref}
        className={cn(componentVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Component.displayName = "Component"

export { Component, componentVariants }
```

## 📚 Resources

- [Design Tokens Documentation](../../../docs/design-tokens.md)
- [Typography Guidelines](../../../docs/typography.md)
- [Icon Assignments](../../../docs/icon-assignments.md)
- [UI/UX Brief](../../../docs/uiux-brief.md)
