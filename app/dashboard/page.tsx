import { UserButton } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const dynamic = 'force-dynamic'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">Subtaskr Dashboard</h1>
          <UserButton afterSignOutUrl="/" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h2>
          <p className="text-gray-600">Manage your projects and break them down into actionable tasks.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-indigo-600">Break Down</CardTitle>
              <CardDescription>
                Start a new project breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Create New Project</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-indigo-600">Promptify</CardTitle>
              <CardDescription>
                Generate AI prompts for tasks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Generate Prompts</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-indigo-600">Smart Summary</CardTitle>
              <CardDescription>
                Create project summaries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Generate Summary</Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>
              Your latest project breakdowns and tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <p>No projects yet. Create your first project to get started!</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
