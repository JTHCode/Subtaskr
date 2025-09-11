'use client'

import { useState } from 'react'

export const dynamic = 'force-dynamic'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { EmptyState } from '@/components/patterns/EmptyState'
// import { CommandK } from '@/components/feature/CommandK'
// import { useTheme } from '@/components/providers/ThemeProvider'
import { Plus } from 'lucide-react'

export default function ComponentsDemo() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark' | 'hc' | 'system'>('light')

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-h1-lg font-heading mb-4">Components Demo</h1>
          <p className="text-body-lg text-muted-foreground">
            Interactive demonstration of all design system components.
          </p>
        </div>

        {/* Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>
              Various button styles and states using semantic tokens
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button>Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="destructive">Destructive Button</Button>
              <Button disabled>Disabled Button</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
            </div>
          </CardContent>
        </Card>

        {/* Form Elements */}
        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>
              Input fields and form controls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="text-sm font-medium mb-2 block">Text Input</label>
                <Input placeholder="Enter your project name..." />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Textarea</label>
                <Textarea placeholder="Describe your project..." rows={3} />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <label htmlFor="terms" className="text-sm">
                  I agree to the terms and conditions
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="notifications" />
                <label htmlFor="notifications" className="text-sm">
                  Enable notifications
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards */}
        <Card>
          <CardHeader>
            <CardTitle>Cards</CardTitle>
            <CardDescription>
              Different card layouts and content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Project Card</CardTitle>
                  <CardDescription>AI-powered project breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Break down complex projects into manageable tasks.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Task Card</CardTitle>
                  <CardDescription>Individual task management</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Status</span>
                    <Badge variant="secondary">In Progress</Badge>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Progress Card</CardTitle>
                  <CardDescription>Project completion tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Badges and Status */}
        <Card>
          <CardHeader>
            <CardTitle>Badges & Status</CardTitle>
            <CardDescription>
              Status indicators and labels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Error</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge className="bg-success text-success-foreground">Success</Badge>
              <Badge className="bg-warning text-warning-foreground">Warning</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Loading States */}
        <Card>
          <CardHeader>
            <CardTitle>Loading States</CardTitle>
            <CardDescription>
              Skeleton loaders and progress indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[150px]" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Loading...</span>
                  <span>60%</span>
                </div>
                <Progress value={60} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modals and Dialogs */}
        <Card>
          <CardHeader>
            <CardTitle>Modals & Dialogs</CardTitle>
            <CardDescription>
              Modal dialogs with focus trapping and accessibility
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Project Settings</DialogTitle>
                    <DialogDescription>
                      Configure your project preferences and AI settings.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Project Name</label>
                      <Input placeholder="My Project" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="ai-enabled" />
                      <label htmlFor="ai-enabled" className="text-sm">
                        Enable AI assistance
                      </label>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setDialogOpen(false)}>
                      Save Changes
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline" onClick={() => setCommandOpen(true)}>
                Open Command Palette
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Empty States */}
        <Card>
          <CardHeader>
            <CardTitle>Empty States</CardTitle>
            <CardDescription>
              Friendly empty state patterns with clear CTAs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Plus className="h-12 w-12" />}
              headline="Create your first project"
              description="Start by breaking down a big project into actionable steps with AI assistance."
              primaryAction={{
                label: "Create Project",
                onClick: () => console.log("Create project")
              }}
              secondaryAction={{
                label: "Learn More",
                onClick: () => console.log("Learn more")
              }}
            />
          </CardContent>
        </Card>

        {/* Theme Toggle */}
        <Card>
          <CardHeader>
            <CardTitle>Theme System</CardTitle>
            <CardDescription>
              Light, dark, and high-contrast theme support
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button 
                variant={theme === 'light' ? 'default' : 'outline'}
                onClick={() => setTheme('light')}
              >
                Light
              </Button>
              <Button 
                variant={theme === 'dark' ? 'default' : 'outline'}
                onClick={() => setTheme('dark')}
              >
                Dark
              </Button>
              <Button 
                variant={theme === 'hc' ? 'default' : 'outline'}
                onClick={() => setTheme('hc')}
              >
                High Contrast
              </Button>
              <Button 
                variant={theme === 'system' ? 'default' : 'outline'}
                onClick={() => setTheme('system')}
              >
                System
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Current theme: {theme}
            </p>
          </CardContent>
        </Card>

        {/* Command Palette */}
        {/* <CommandK open={commandOpen} onOpenChange={setCommandOpen} /> */}
      </div>
    </div>
  )
}
