import type { Meta, StoryObj } from '@storybook/react'
import { Search, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'error', 'warning', 'success'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="w-80 space-y-2">
      <label htmlFor="input" className="text-sm font-medium">
        Label
      </label>
      <Input id="input" placeholder="Enter text..." />
    </div>
  ),
}

export const WithHelperText: Story = {
  args: {
    placeholder: 'Enter text...',
    helperText: 'This is helper text',
  },
}

export const WithLeftIcon: Story = {
  args: {
    placeholder: 'Search...',
    leftIcon: <Search className="h-4 w-4" />,
  },
}

export const WithRightIcon: Story = {
  args: {
    placeholder: 'Enter email...',
    rightIcon: <Mail className="h-4 w-4" />,
  },
}

export const WithBothIcons: Story = {
  args: {
    placeholder: 'Search...',
    leftIcon: <Search className="h-4 w-4" />,
    rightIcon: <Eye className="h-4 w-4" />,
  },
}

export const Error: Story = {
  args: {
    placeholder: 'Enter text...',
    errorMessage: 'This field is required',
  },
}

export const Warning: Story = {
  args: {
    placeholder: 'Enter text...',
    warningMessage: 'This field has a warning',
  },
}

export const Success: Story = {
  args: {
    placeholder: 'Enter text...',
    successMessage: 'This field is valid',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    placeholder: 'Small input...',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    placeholder: 'Large input...',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input...',
    disabled: true,
  },
}

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'Enter your email...',
    leftIcon: <Mail className="h-4 w-4" />,
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter your password...',
    leftIcon: <Lock className="h-4 w-4" />,
    rightIcon: <Eye className="h-4 w-4" />,
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div>
        <label className="text-sm font-medium">Default</label>
        <Input placeholder="Default input" />
      </div>
      <div>
        <label className="text-sm font-medium">Error</label>
        <Input placeholder="Error input" errorMessage="This field is required" />
      </div>
      <div>
        <label className="text-sm font-medium">Warning</label>
        <Input placeholder="Warning input" warningMessage="This field has a warning" />
      </div>
      <div>
        <label className="text-sm font-medium">Success</label>
        <Input placeholder="Success input" successMessage="This field is valid" />
      </div>
      <div>
        <label className="text-sm font-medium">Disabled</label>
        <Input placeholder="Disabled input" disabled />
      </div>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div>
        <label className="text-sm font-medium">Small</label>
        <Input size="sm" placeholder="Small input" />
      </div>
      <div>
        <label className="text-sm font-medium">Default</label>
        <Input size="default" placeholder="Default input" />
      </div>
      <div>
        <label className="text-sm font-medium">Large</label>
        <Input size="lg" placeholder="Large input" />
      </div>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div>
        <label className="text-sm font-medium">Search</label>
        <Input placeholder="Search..." leftIcon={<Search className="h-4 w-4" />} />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input placeholder="Email..." leftIcon={<Mail className="h-4 w-4" />} />
      </div>
      <div>
        <label className="text-sm font-medium">Password</label>
        <Input 
          placeholder="Password..." 
          leftIcon={<Lock className="h-4 w-4" />} 
          rightIcon={<Eye className="h-4 w-4" />} 
        />
      </div>
    </div>
  ),
}
