import type { Meta, StoryObj } from '@storybook/react'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'

const meta: Meta<typeof Alert> = {
  title: 'UI/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'warning', 'success', 'info'],
    },
    showIcon: {
      control: { type: 'boolean' },
    },
    dismissible: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
  ),
}

export const Warning: Story = {
  render: () => (
    <Alert variant="warning">
      <AlertTitle>Warning</AlertTitle>
      <AlertDescription>
        This action cannot be undone. This will permanently delete your account.
      </AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  render: () => (
    <Alert variant="success">
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>
        Your changes have been saved successfully.
      </AlertDescription>
    </Alert>
  ),
}

export const Info: Story = {
  render: () => (
    <Alert variant="info">
      <AlertTitle>Information</AlertTitle>
      <AlertDescription>
        This is some helpful information about the current process.
      </AlertDescription>
    </Alert>
  ),
}

export const WithoutIcon: Story = {
  render: () => (
    <Alert showIcon={false}>
      <AlertTitle>No Icon</AlertTitle>
      <AlertDescription>
        This alert doesn't show an icon.
      </AlertDescription>
    </Alert>
  ),
}

export const Dismissible: Story = {
  render: () => (
    <Alert dismissible onDismiss={() => alert('Alert dismissed!')}>
      <AlertTitle>Dismissible</AlertTitle>
      <AlertDescription>
        This alert can be dismissed by clicking the X button.
      </AlertDescription>
    </Alert>
  ),
}

export const DismissibleDestructive: Story = {
  render: () => (
    <Alert variant="destructive" dismissible onDismiss={() => alert('Alert dismissed!')}>
      <AlertTitle>Dismissible Error</AlertTitle>
      <AlertDescription>
        This error alert can be dismissed.
      </AlertDescription>
    </Alert>
  ),
}

export const SimpleMessage: Story = {
  render: () => (
    <Alert>
      <AlertDescription>
        This is a simple alert message without a title.
      </AlertDescription>
    </Alert>
  ),
}

export const LongContent: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Long Content Alert</AlertTitle>
      <AlertDescription>
        This is a longer alert message that demonstrates how the component handles
        multiple lines of text. The alert should expand to accommodate the content
        while maintaining proper spacing and readability. This is particularly useful
        for error messages or detailed information that users need to read.
      </AlertDescription>
    </Alert>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Alert variant="default">
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>This is a default alert message.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Destructive</AlertTitle>
        <AlertDescription>This is a destructive alert message.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>This is a warning alert message.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>This is a success alert message.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>This is an info alert message.</AlertDescription>
      </Alert>
    </div>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Alert with Actions</AlertTitle>
      <AlertDescription>
        This alert includes action buttons in the description.
      </AlertDescription>
      <div className="mt-3 flex gap-2">
        <button className="text-sm font-medium underline underline-offset-4 hover:no-underline">
          View details
        </button>
        <button className="text-sm font-medium underline underline-offset-4 hover:no-underline">
          Learn more
        </button>
      </div>
    </Alert>
  ),
}

export const InContext: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Alert variant="success">
        <AlertTitle>Project Created</AlertTitle>
        <AlertDescription>
          Your new project "My Awesome Project" has been created successfully.
        </AlertDescription>
      </Alert>
      
      <Alert variant="warning">
        <AlertTitle>Storage Warning</AlertTitle>
        <AlertDescription>
          You're using 85% of your storage quota. Consider upgrading your plan.
        </AlertDescription>
      </Alert>
      
      <Alert variant="destructive" dismissible onDismiss={() => alert('Dismissed!')}>
        <AlertTitle>Connection Failed</AlertTitle>
        <AlertDescription>
          Unable to connect to the server. Please check your internet connection.
        </AlertDescription>
      </Alert>
      
      <Alert variant="info">
        <AlertTitle>New Feature Available</AlertTitle>
        <AlertDescription>
          Check out our new AI-powered task breakdown feature in the dashboard.
        </AlertDescription>
      </Alert>
    </div>
  ),
}
