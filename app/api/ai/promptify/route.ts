import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { generatePromptForTask } from '@/lib/ai/ai'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { taskDescription } = await req.json()

    if (!taskDescription) {
      return NextResponse.json({ error: 'Task description is required' }, { status: 400 })
    }

    const prompt = await generatePromptForTask(taskDescription)
    
    return NextResponse.json({ prompt })
  } catch (error) {
    console.error('Promptify API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
