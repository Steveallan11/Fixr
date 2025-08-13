import { NextRequest, NextResponse } from 'next/server'
import { fixrAI } from '@/lib/ai/openai'
import { z } from 'zod'

const TriageRequestSchema = z.object({
  message: z.string().min(1),
  conversationHistory: z.array(z.string()).optional().default([]),
  userRole: z.enum(['homeowner', 'tenant', 'landlord']).optional().default('homeowner')
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, conversationHistory } = TriageRequestSchema.parse(body)

    // Perform AI triage
    const triageResult = await fixrAI.triage(message, conversationHistory)

    // Generate follow-up questions if needed
    let questions = triageResult.followup_questions
    let chips: Array<{id: string, label: string, value: string, icon?: string}> = []

    if (triageResult.missing_slots.length > 0) {
      const questionGeneration = await fixrAI.generateQuestions(
        triageResult.missing_slots,
        triageResult.trade_category,
        conversationHistory
      )
      questions = questionGeneration.questions
      chips = questionGeneration.chips
    } else {
      // If no missing slots, generate appropriate chips for next steps
      chips = [
        { id: 'get_price', label: 'Get price estimate', value: 'get_price', icon: '💰' },
        { id: 'find_trades', label: 'Find tradespeople', value: 'find_trades', icon: '👥' }
      ]
    }

    return NextResponse.json({
      success: true,
      data: {
        ...triageResult,
        questions,
        chips,
        suggested_response: questions[0] || "Great! I've understood your issue. What would you like to do next?"
      }
    })

  } catch (error) {
    console.error('Triage API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request format', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to process triage request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Fixr AI Triage Endpoint',
    usage: 'POST with { message: string, conversationHistory?: string[] }'
  })
}