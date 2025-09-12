import type { Meta, StoryObj } from '@storybook/react'
import { Plus, Send, Star, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'destructive', 'ghost', 'outline', 'link'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg', 'icon', 'icon-sm', 'icon-lg'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    loading: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Button',
  },
}

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary Button',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost Button',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline Button',
  },
}

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link Button',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small Button',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large Button',
  },
}

export const WithLeftIcon: Story = {
  args: {
    leftIcon: <Plus className="h-4 w-4" />,
    children: 'Add Item',
  },
}

export const WithRightIcon: Story = {
  args: {
    rightIcon: <Send className="h-4 w-4" />,
    children: 'Send',
  },
}

export const WithBothIcons: Story = {
  args: {
    leftIcon: <Star className="h-4 w-4" />,
    rightIcon: <Plus className="h-4 w-4" />,
    children: 'Star & Add',
  },
}

export const IconButton: Story = {
  args: {
    size: 'icon',
    children: <Plus className="h-4 w-4" />,
    'aria-label': 'Add',
  },
}

export const IconButtonSmall: Story = {
  args: {
    size: 'icon-sm',
    children: <Plus className="h-3 w-3" />,
    'aria-label': 'Add',
  },
}

export const IconButtonLarge: Story = {
  args: {
    size: 'icon-lg',
    children: <Plus className="h-5 w-5" />,
    'aria-label': 'Add',
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Loading...',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
}

export const LoadingDisabled: Story = {
  args: {
    loading: true,
    disabled: true,
    children: 'Loading...',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Icon">
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button leftIcon={<Plus className="h-4 w-4" />}>Add Item</Button>
      <Button rightIcon={<Send className="h-4 w-4" />}>Send</Button>
      <Button leftIcon={<Star className="h-4 w-4" />} rightIcon={<Plus className="h-4 w-4" />}>
        Star & Add
      </Button>
      <Button size="icon" aria-label="Delete">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  ),
}
