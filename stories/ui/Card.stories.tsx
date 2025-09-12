import type { Meta, StoryObj } from '@storybook/react'
import { Star, MoreHorizontal, Heart } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'elevated', 'outlined', 'filled'],
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'default', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is the card content. It can contain any React elements.</p>
      </CardContent>
    </Card>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Card with Footer</CardTitle>
        <CardDescription>This card has a footer section</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
}

export const Elevated: Story = {
  render: () => (
    <Card variant="elevated" className="w-80">
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>This card has elevated shadow</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Elevated card content.</p>
      </CardContent>
    </Card>
  ),
}

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" className="w-80">
      <CardHeader>
        <CardTitle>Outlined Card</CardTitle>
        <CardDescription>This card has a strong border</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Outlined card content.</p>
      </CardContent>
    </Card>
  ),
}

export const Filled: Story = {
  render: () => (
    <Card variant="filled" className="w-80">
      <CardHeader>
        <CardTitle>Filled Card</CardTitle>
        <CardDescription>This card has a filled background</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Filled card content.</p>
      </CardContent>
    </Card>
  ),
}

export const SmallPadding: Story = {
  render: () => (
    <Card padding="sm" className="w-80">
      <CardHeader>
        <CardTitle>Small Padding</CardTitle>
        <CardDescription>This card has small padding</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card with small padding.</p>
      </CardContent>
    </Card>
  ),
}

export const LargePadding: Story = {
  render: () => (
    <Card padding="lg" className="w-80">
      <CardHeader>
        <CardTitle>Large Padding</CardTitle>
        <CardDescription>This card has large padding</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card with large padding.</p>
      </CardContent>
    </Card>
  ),
}

export const NoPadding: Story = {
  render: () => (
    <Card padding="none" className="w-80">
      <div className="p-6">
        <CardHeader>
          <CardTitle>No Padding</CardTitle>
          <CardDescription>This card has no default padding</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Card with no padding (manually added padding to content).</p>
        </CardContent>
      </div>
    </Card>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Card with Actions</CardTitle>
            <CardDescription>This card has action buttons in the header</CardDescription>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p>Card content with actions in the header.</p>
      </CardContent>
    </Card>
  ),
}

export const WithBadges: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Card with Badges</CardTitle>
            <CardDescription>This card has badges in the header</CardDescription>
          </div>
          <Badge variant="pro">Pro</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p>Card content with badges.</p>
      </CardContent>
    </Card>
  ),
}

export const Interactive: Story = {
  render: () => (
    <Card className="w-80 hover:shadow-3 transition-shadow cursor-pointer">
      <CardHeader>
        <CardTitle>Interactive Card</CardTitle>
        <CardDescription>This card is interactive and hoverable</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Hover over this card to see the shadow effect.</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" size="sm">
          <Heart className="h-4 w-4 mr-2" />
          Like
        </Button>
        <Button variant="ghost" size="sm">
          <Star className="h-4 w-4 mr-2" />
          Star
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-full max-w-4xl">
      <Card variant="default">
        <CardHeader>
          <CardTitle>Default</CardTitle>
          <CardDescription>Default card variant</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Default card content.</p>
        </CardContent>
      </Card>
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Elevated</CardTitle>
          <CardDescription>Elevated card variant</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Elevated card content.</p>
        </CardContent>
      </Card>
      <Card variant="outlined">
        <CardHeader>
          <CardTitle>Outlined</CardTitle>
          <CardDescription>Outlined card variant</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Outlined card content.</p>
        </CardContent>
      </Card>
      <Card variant="filled">
        <CardHeader>
          <CardTitle>Filled</CardTitle>
          <CardDescription>Filled card variant</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Filled card content.</p>
        </CardContent>
      </Card>
    </div>
  ),
}

export const AllPaddingSizes: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-2xl">
      <Card padding="none" className="border-2 border-dashed">
        <div className="p-2">
          <CardHeader>
            <CardTitle>No Padding</CardTitle>
            <CardDescription>padding="none"</CardDescription>
          </CardHeader>
          <CardContent>
            <p>No default padding (manually added minimal padding).</p>
          </CardContent>
        </div>
      </Card>
      <Card padding="sm">
        <CardHeader>
          <CardTitle>Small Padding</CardTitle>
          <CardDescription>padding="sm"</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Small padding card.</p>
        </CardContent>
      </Card>
      <Card padding="default">
        <CardHeader>
          <CardTitle>Default Padding</CardTitle>
          <CardDescription>padding="default"</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Default padding card.</p>
        </CardContent>
      </Card>
      <Card padding="lg">
        <CardHeader>
          <CardTitle>Large Padding</CardTitle>
          <CardDescription>padding="lg"</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Large padding card.</p>
        </CardContent>
      </Card>
    </div>
  ),
}
