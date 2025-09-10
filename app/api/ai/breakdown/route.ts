import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { breakDownProject } from '@/lib/ai/ai'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { projectDescription } = await req.json()

    if (!projectDescription) {
      return NextResponse.json({ error: 'Project description is required' }, { status: 400 })
    }

    const breakdown = await breakDownProject(projectDescription)
    
    return NextResponse.json({ breakdown })
  } catch (error) {
    console.error('Breakdown API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
