import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { generateProjectSummary } from '@/lib/ai/ai'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { projectData } = await req.json()

    if (!projectData) {
      return NextResponse.json({ error: 'Project data is required' }, { status: 400 })
    }

    const summary = await generateProjectSummary(projectData)
    
    return NextResponse.json({ summary })
  } catch (error) {
    console.error('Summary API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
