import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const dynamic = 'force-dynamic'

export default function TypographyDemo() {
  const typeScale = [
    {
      name: 'Heading 1',
      classes: 'text-h1-sm sm:text-h1-md lg:text-h1-lg',
      description: 'Main page titles and hero headings'
    },
    {
      name: 'Heading 2', 
      classes: 'text-h2-sm sm:text-h2-md lg:text-h2-lg',
      description: 'Section headings and card titles'
    },
    {
      name: 'Body Text',
      classes: 'text-body-sm sm:text-body-md lg:text-body-lg',
      description: 'Main content text and descriptions'
    }
  ]

  const fontFamilies = [
    {
      name: 'Heading Font',
      family: 'Plus Jakarta Sans',
      variable: '--font-heading',
      description: 'Used for all headings and titles'
    },
    {
      name: 'Body Font',
      family: 'Inter',
      variable: '--font-body', 
      description: 'Used for body text and UI elements'
    },
    {
      name: 'Mono Font',
      family: 'Cascadia Code',
      variable: '--font-mono',
      description: 'Used for code and technical content'
    }
  ]

  const sampleText = {
    heading: 'Break Down Big Projects with AI',
    subheading: 'Transform complex projects into actionable steps',
    body: 'Subtaskr helps you break down complex projects into manageable, actionable steps. Our AI-powered system generates intelligent prompts for each task and creates comprehensive project summaries that keep you organized and focused.',
    code: 'const project = await breakDownProject(description);'
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-h1-lg font-heading mb-4">Typography System Demo</h1>
          <p className="text-body-lg text-muted-foreground">
            Responsive typography scale and font families used throughout Subtaskr.
          </p>
        </div>

        {/* Font Families */}
        <Card>
          <CardHeader>
            <CardTitle>Font Families</CardTitle>
            <CardDescription>
              Three font families optimized for different content types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {fontFamilies.map((font) => (
                <div key={font.name} className="space-y-2">
                  <div className="flex items-center gap-4">
                    <h3 className="font-semibold">{font.name}</h3>
                    <span className="text-sm text-muted-foreground font-mono">{font.variable}</span>
                  </div>
                  <div className="text-lg" style={{ fontFamily: `var(${font.variable})` }}>
                    {font.family}
                  </div>
                  <p className="text-sm text-muted-foreground">{font.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Responsive Type Scale */}
        <Card>
          <CardHeader>
            <CardTitle>Responsive Type Scale</CardTitle>
            <CardDescription>
              Typography that adapts to different screen sizes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {typeScale.map((type) => (
                <div key={type.name} className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-1">{type.name}</h3>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                    <code className="text-xs font-mono bg-muted px-2 py-1 rounded">
                      {type.classes}
                    </code>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Small screens */}
                    <div className="border-l-4 border-accent pl-4">
                      <div className="text-xs text-muted-foreground mb-2">Small (640px+)</div>
                      <div className={type.classes}>
                        {type.name === 'Heading 1' && sampleText.heading}
                        {type.name === 'Heading 2' && sampleText.subheading}
                        {type.name === 'Body Text' && sampleText.body}
                      </div>
                    </div>
                    
                    {/* Medium screens */}
                    <div className="border-l-4 border-accent pl-4">
                      <div className="text-xs text-muted-foreground mb-2">Medium (768px+)</div>
                      <div className={type.classes}>
                        {type.name === 'Heading 1' && sampleText.heading}
                        {type.name === 'Heading 2' && sampleText.subheading}
                        {type.name === 'Body Text' && sampleText.body}
                      </div>
                    </div>
                    
                    {/* Large screens */}
                    <div className="border-l-4 border-accent pl-4">
                      <div className="text-xs text-muted-foreground mb-2">Large (1024px+)</div>
                      <div className={type.classes}>
                        {type.name === 'Heading 1' && sampleText.heading}
                        {type.name === 'Heading 2' && sampleText.subheading}
                        {type.name === 'Body Text' && sampleText.body}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sample Content */}
        <Card>
          <CardHeader>
            <CardTitle>Sample Content</CardTitle>
            <CardDescription>
              How typography looks in real content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <article className="space-y-6">
              <header>
                <h1 className="text-h1-sm sm:text-h1-md lg:text-h1-lg font-heading">
                  {sampleText.heading}
                </h1>
                <h2 className="text-h2-sm sm:text-h2-md lg:text-h2-lg font-heading text-muted-foreground mt-2">
                  {sampleText.subheading}
                </h2>
              </header>
              
              <div className="space-y-4">
                <p className="text-body-sm sm:text-body-md lg:text-body-lg font-body">
                  {sampleText.body}
                </p>
                
                <p className="text-body-sm sm:text-body-md lg:text-body-lg font-body">
                  Our AI analyzes your project description and breaks it down into specific, 
                  actionable tasks. Each task comes with intelligent prompts that help you 
                  leverage AI tools effectively, and you can generate comprehensive project 
                  summaries to track your progress.
                </p>
              </div>
              
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="text-h2-sm font-heading mb-2">Code Example</h3>
                <code className="text-sm font-mono text-muted-foreground">
                  {sampleText.code}
                </code>
              </div>
            </article>
          </CardContent>
        </Card>

        {/* Font Weights */}
        <Card>
          <CardHeader>
            <CardTitle>Font Weights</CardTitle>
            <CardDescription>
              Available font weights for different text styles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Body Text (380)</div>
                  <div className="text-body-lg font-body" style={{ fontWeight: 380 }}>
                    Regular body text weight
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Heading 2 (475)</div>
                  <div className="text-h2-lg font-heading" style={{ fontWeight: 475 }}>
                    Medium heading weight
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Heading 1 (620)</div>
                  <div className="text-h1-lg font-heading" style={{ fontWeight: 620 }}>
                    Bold heading weight
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
