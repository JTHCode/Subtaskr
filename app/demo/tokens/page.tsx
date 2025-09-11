import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const dynamic = 'force-dynamic'

export default function TokensDemo() {
  const colorRamps = [
    { name: 'Primary', prefix: 'primary' },
    { name: 'Secondary', prefix: 'secondary' },
    { name: 'Neutral', prefix: 'neutral' },
    { name: 'Success', prefix: 'success' },
    { name: 'Warning', prefix: 'warning' },
    { name: 'Destructive', prefix: 'destructive' },
  ]

  const semanticTokens = [
    { name: 'Background', token: '--bg', description: 'Primary background color' },
    { name: 'Background Muted', token: '--bg-muted', description: 'Secondary background color' },
    { name: 'Foreground', token: '--fg', description: 'Primary text color' },
    { name: 'Foreground Muted', token: '--fg-muted', description: 'Secondary text color' },
    { name: 'Accent', token: '--accent', description: 'Primary accent color' },
    { name: 'Destructive', token: '--destructive', description: 'Error/danger color' },
    { name: 'Warning', token: '--warning', description: 'Warning color' },
    { name: 'Success', token: '--success', description: 'Success color' },
  ]

  const spacingTokens = [
    { name: 'Space 1', value: '4px', token: '--space-1' },
    { name: 'Space 2', value: '8px', token: '--space-2' },
    { name: 'Space 4', value: '16px', token: '--space-4' },
    { name: 'Space 6', value: '24px', token: '--space-6' },
    { name: 'Space 8', value: '32px', token: '--space-8' },
    { name: 'Space 12', value: '48px', token: '--space-12' },
  ]

  const radiusTokens = [
    { name: 'Small', value: '6px', token: '--radius-sm' },
    { name: 'Medium', value: '10px', token: '--radius-md' },
    { name: 'Large', value: '14px', token: '--radius-lg' },
    { name: 'Extra Large', value: '18px', token: '--radius-xl' },
    { name: '2X Large', value: '24px', token: '--radius-2xl' },
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-h1-lg font-heading mb-4">Design Tokens Demo</h1>
          <p className="text-body-lg text-muted-foreground">
            Visual representation of all design tokens in the Subtaskr design system.
          </p>
        </div>

        {/* Color Ramps */}
        <Card>
          <CardHeader>
            <CardTitle>Color Ramps</CardTitle>
            <CardDescription>
              Six color ramps with values from 50 to 900
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {colorRamps.map((ramp) => (
                <div key={ramp.name} className="space-y-2">
                  <h3 className="font-semibold">{ramp.name}</h3>
                  <div className="space-y-1">
                    {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                      <div key={shade} className="flex items-center gap-3">
                        <div 
                          className={`w-8 h-8 rounded border`}
                          style={{ backgroundColor: `var(--color-${ramp.prefix}-${shade})` }}
                        />
                        <span className="text-sm font-mono">{shade}</span>
                        <span className="text-xs text-muted-foreground font-mono">
                          --color-{ramp.prefix}-{shade}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Semantic Tokens */}
        <Card>
          <CardHeader>
            <CardTitle>Semantic Tokens</CardTitle>
            <CardDescription>
              Semantic color mappings used throughout the application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {semanticTokens.map((token) => (
                <div key={token.name} className="flex items-center gap-4 p-3 rounded-lg border">
                  <div 
                    className="w-12 h-12 rounded border"
                    style={{ backgroundColor: `var(${token.token})` }}
                  />
                  <div>
                    <div className="font-semibold">{token.name}</div>
                    <div className="text-sm text-muted-foreground">{token.description}</div>
                    <div className="text-xs font-mono text-muted-foreground">{token.token}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Spacing Tokens */}
        <Card>
          <CardHeader>
            <CardTitle>Spacing Scale</CardTitle>
            <CardDescription>
              4pt base spacing system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {spacingTokens.map((space) => (
                <div key={space.name} className="flex items-center gap-4">
                  <div 
                    className="bg-accent rounded"
                    style={{ width: space.value, height: '16px' }}
                  />
                  <div>
                    <span className="font-semibold">{space.name}</span>
                    <span className="text-sm text-muted-foreground ml-2">{space.value}</span>
                    <span className="text-xs font-mono text-muted-foreground ml-2">{space.token}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Radius Tokens */}
        <Card>
          <CardHeader>
            <CardTitle>Border Radius</CardTitle>
            <CardDescription>
              Corner radius values for different UI elements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {radiusTokens.map((radius) => (
                <div key={radius.name} className="text-center space-y-2">
                  <div 
                    className="w-16 h-16 bg-accent mx-auto"
                    style={{ borderRadius: `var(${radius.token})` }}
                  />
                  <div className="text-sm font-semibold">{radius.name}</div>
                  <div className="text-xs text-muted-foreground">{radius.value}</div>
                  <div className="text-xs font-mono text-muted-foreground">{radius.token}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Shadow Tokens */}
        <Card>
          <CardHeader>
            <CardTitle>Shadows & Elevation</CardTitle>
            <CardDescription>
              Layered elevation system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[0, 1, 2, 3, 4].map((level) => (
                <div key={level} className="text-center space-y-2">
                  <div 
                    className="w-16 h-16 bg-background border mx-auto"
                    style={{ boxShadow: `var(--shadow-${level})` }}
                  />
                  <div className="text-sm font-semibold">Shadow {level}</div>
                  <div className="text-xs font-mono text-muted-foreground">--shadow-{level}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
