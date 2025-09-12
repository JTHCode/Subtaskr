import type { Meta, StoryObj } from '@storybook/react'
import { Star, Check, AlertCircle, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'destructive', 'warning', 'success', 'outline', 'ghost', 'pro'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Badge',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Error',
  },
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Warning',
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Success',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost',
  },
}

export const Pro: Story = {
  args: {
    variant: 'pro',
    children: 'Pro',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
}

export const WithLeftIcon: Story = {
  args: {
    leftIcon: <Check className="h-3 w-3" />,
    children: 'Completed',
  },
}

export const WithRightIcon: Story = {
  args: {
    rightIcon: <X className="h-3 w-3" />,
    children: 'Dismissible',
  },
}

export const WithBothIcons: Story = {
  args: {
    leftIcon: <Star className="h-3 w-3" />,
    rightIcon: <Check className="h-3 w-3" />,
    children: 'Featured',
  },
}

export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" leftIcon={<Check className="h-3 w-3" />}>
        Active
      </Badge>
      <Badge variant="warning" leftIcon={<AlertCircle className="h-3 w-3" />}>
        Pending
      </Badge>
      <Badge variant="destructive" leftIcon={<X className="h-3 w-3" />}>
        Failed
      </Badge>
      <Badge variant="secondary">
        Draft
      </Badge>
    </div>
  ),
}

export const PlanBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="outline">Free</Badge>
      <Badge variant="pro" leftIcon={<Star className="h-3 w-3" />}>
        Pro
      </Badge>
      <Badge variant="secondary">Enterprise</Badge>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="pro">Pro</Badge>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge size="sm">Small</Badge>
      <Badge size="default">Default</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge leftIcon={<Check className="h-3 w-3" />}>With Left Icon</Badge>
      <Badge rightIcon={<X className="h-3 w-3" />}>With Right Icon</Badge>
      <Badge leftIcon={<Star className="h-3 w-3" />} rightIcon={<Check className="h-3 w-3" />}>
        Both Icons
      </Badge>
    </div>
  ),
}

export const Interactive: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge 
        variant="outline" 
        className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
        onClick={() => alert('Badge clicked!')}
      >
        Clickable
      </Badge>
      <Badge 
        variant="ghost" 
        className="cursor-pointer hover:bg-muted transition-colors"
        onClick={() => alert('Badge clicked!')}
      >
        Hoverable
      </Badge>
    </div>
  ),
}

export const LongText: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Short</Badge>
      <Badge>Medium Length</Badge>
      <Badge>This is a very long badge text that might wrap</Badge>
    </div>
  ),
}

export const InContext: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Project Status</h3>
        <Badge variant="success" leftIcon={<Check className="h-3 w-3" />}>
          Active
        </Badge>
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Plan Type</h3>
        <Badge variant="pro" leftIcon={<Star className="h-3 w-3" />}>
          Pro
        </Badge>
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Last Updated</h3>
        <Badge variant="outline">2 hours ago</Badge>
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Priority</h3>
        <Badge variant="warning" leftIcon={<AlertCircle className="h-3 w-3" />}>
          High
        </Badge>
      </div>
    </div>
  ),
}
