'use client'

import { SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CommandK } from '@/components/feature/CommandK'
import { useTheme } from '@/components/providers/ThemeProvider'
import { useState } from 'react'
import { Moon, Sun, Monitor } from 'lucide-react'

export default function Home() {
  const [commandOpen, setCommandOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-indigo-600">Subtaskr</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCommandOpen(true)}
              className="text-muted-foreground"
            >
              ⌘K
            </Button>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme('light')}
                className={theme === 'light' ? 'bg-accent' : ''}
              >
                <Sun className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme('dark')}
                className={theme === 'dark' ? 'bg-accent' : ''}
              >
                <Moon className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme('system')}
                className={theme === 'system' ? 'bg-accent' : ''}
              >
                <Monitor className="h-4 w-4" />
              </Button>
            </div>
            <SignInButton mode="modal">
              <Button variant="ghost">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Get Started</Button>
            </SignUpButton>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Break Down Big Projects with AI
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Transform complex projects into actionable steps, generate AI-optimized prompts, 
            and create comprehensive project summaries.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <SignUpButton mode="modal">
              <Button size="lg" className="text-lg px-8 py-6">
                Start Your First Project
              </Button>
            </SignUpButton>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Learn More
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-indigo-600">Break Down</CardTitle>
                <CardDescription>
                  AI-powered project decomposition into actionable subtasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Simply describe your project and let AI break it down into manageable, 
                  prioritized tasks with time estimates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-indigo-600">Promptify</CardTitle>
                <CardDescription>
                  Generate AI-optimized prompts for each task
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Get context-aware prompts that help you leverage AI tools effectively 
                  for each specific task.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-indigo-600">Smart Summary</CardTitle>
                <CardDescription>
                  Create comprehensive project overviews and reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Generate markdown-style summaries with progress tracking, 
                  timelines, and resource requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p>&copy; 2024 Subtaskr. Built with Next.js, TypeScript, and AI.</p>
        </div>
      </footer>

      {/* Command Palette */}
      <CommandK open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  )
}
