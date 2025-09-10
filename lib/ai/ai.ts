import { openai } from '@ai-sdk/openai'
import { google } from '@ai-sdk/google'
import { generateText, streamText } from 'ai'

// Initialize AI providers
const openaiProvider = openai({
  apiKey: process.env.OPENAI_API_KEY,
})

const geminiProvider = google({
  apiKey: process.env.GEMINI_API_KEY,
})

// Default to OpenAI, fallback to Gemini
const getProvider = () => {
  if (process.env.OPENAI_API_KEY) {
    return openaiProvider
  }
  if (process.env.GEMINI_API_KEY) {
    return geminiProvider
  }
  throw new Error('No AI provider API key found')
}

export async function generateAIResponse(prompt: string, options?: {
  maxTokens?: number
  temperature?: number
}) {
  try {
    const result = await generateText({
      model: getProvider(),
      prompt,
      maxTokens: options?.maxTokens || 1000,
      temperature: options?.temperature || 0.7,
    })

    return result.text
  } catch (error) {
    console.error('AI generation error:', error)
    throw new Error('Failed to generate AI response')
  }
}

export async function streamAIResponse(prompt: string, options?: {
  maxTokens?: number
  temperature?: number
}) {
  try {
    const result = await streamText({
      model: getProvider(),
      prompt,
      maxTokens: options?.maxTokens || 1000,
      temperature: options?.temperature || 0.7,
    })

    return result
  } catch (error) {
    console.error('AI streaming error:', error)
    throw new Error('Failed to stream AI response')
  }
}

// Specific functions for Subtaskr features
export async function breakDownProject(projectDescription: string) {
  const prompt = `Break down this project into actionable subtasks: "${projectDescription}"
  
  Return a JSON array of objects with this structure:
  [
    {
      "title": "Task title",
      "description": "Detailed description",
      "priority": "high|medium|low",
      "estimatedTime": "X hours/days"
    }
  ]`

  return generateAIResponse(prompt, { maxTokens: 2000 })
}

export async function generatePromptForTask(taskDescription: string) {
  const prompt = `Generate an AI-friendly prompt for this task: "${taskDescription}"
  
  The prompt should be specific, actionable, and optimized for AI assistance. Include:
  - Clear context
  - Specific deliverables
  - Success criteria
  - Any relevant constraints or requirements`

  return generateAIResponse(prompt, { maxTokens: 1000 })
}

export async function generateProjectSummary(projectData: any) {
  const prompt = `Generate a comprehensive project summary in Markdown format for this project data: ${JSON.stringify(projectData)}
  
  Include:
  - Project overview
  - Key objectives
  - Progress status
  - Next steps
  - Timeline
  - Resources needed`

  return generateAIResponse(prompt, { maxTokens: 1500 })
}
