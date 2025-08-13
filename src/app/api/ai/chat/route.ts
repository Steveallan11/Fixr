import { NextRequest, NextResponse } from 'next/server'
import { fixrAI } from '@/lib/ai/openai'
import { z } from 'zod'

const ChatRequestSchema = z.object({
  message: z.string().min(1),
  conversationHistory: z.array(z.string()).optional().default([]),
  context: z.object({
    currentState: z.string().optional(),
    entities: z.record(z.unknown()).optional(),
    userRole: z.enum(['homeowner', 'tenant', 'landlord']).optional().default('homeowner')
  }).optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, conversationHistory, context } = ChatRequestSchema.parse(body)

    // Extract entities from conversation history
    const entityExtraction = await fixrAI.extractEntities([...conversationHistory, message])
    
    // Determine next action based on conversation state and extracted entities
    let response: string
    let chips: Array<{id: string, label: string, value: string, icon?: string}> = []
    let nextState = context?.currentState || 'triage'

    // If we have enough info for triage but missing location, ask for it
    if (entityExtraction.entities.trade_category && !entityExtraction.entities.location?.postcode) {
      response = "I understand you need a " + entityExtraction.entities.trade_category + ". What's your postcode so I can find local tradespeople?"
      chips = [
        { id: 'share_location', label: 'Share location', value: 'share_location', icon: '📍' }
      ]
      nextState = 'slot_filling'
    }
    // If we have trade and location, offer pricing
    else if (entityExtraction.entities.trade_category && entityExtraction.entities.location?.postcode) {
      const pricing = await fixrAI.calculatePricing(
        entityExtraction.entities.trade_category,
        entityExtraction.entities.urgency || 'standard',
        entityExtraction.entities.symptoms || message,
        entityExtraction.entities.location.postcode
      )
      
      response = `Based on your ${entityExtraction.entities.trade_category} issue, I estimate this will cost ${pricing.explanation}. Would you like me to find available tradespeople?`
      chips = [
        { id: 'find_trades', label: 'Find tradespeople', value: 'find_trades', icon: '👥' },
        { id: 'get_quote', label: 'Get detailed quote', value: 'get_quote', icon: '💰' }
      ]
      nextState = 'price_estimate'
    }
    // If missing critical info, perform triage
    else if (!entityExtraction.entities.trade_category) {
      const triageResult = await fixrAI.triage(message, conversationHistory)
      response = triageResult.followup_questions[0] || "What type of issue do you need help with?"
      
      // Generate appropriate chips based on triage
      if (triageResult.trade_category === 'plumber') {
        chips = [
          { id: 'emergency', label: 'Water emergency', value: 'emergency', icon: '🚨' },
          { id: 'leak', label: 'Small leak', value: 'same_day', icon: '💧' },
          { id: 'repair', label: 'General repair', value: 'standard', icon: '🔧' }
        ]
      } else if (triageResult.trade_category === 'electrician') {
        chips = [
          { id: 'emergency', label: 'Power emergency', value: 'emergency', icon: '⚡' },
          { id: 'partial', label: 'Partial outage', value: 'same_day', icon: '🔌' },
          { id: 'repair', label: 'General electrical', value: 'standard', icon: '💡' }
        ]
      } else {
        chips = [
          { id: 'urgent', label: 'Urgent', value: 'same_day', icon: '⚡' },
          { id: 'standard', label: 'Few days is fine', value: 'standard', icon: '📅' }
        ]
      }
      nextState = 'triage'
    }
    // Fallback to general conversation
    else {
      response = await fixrAI.generateResponse(
        message, 
        conversationHistory,
        `Current entities: ${JSON.stringify(entityExtraction.entities)}`
      )
      
      // Generate contextual chips
      if (entityExtraction.missing_required.includes('urgency')) {
        chips = [
          { id: 'emergency', label: 'Emergency', value: 'emergency', icon: '🚨' },
          { id: 'today', label: 'Today', value: 'same_day', icon: '⚡' },
          { id: 'standard', label: 'Few days OK', value: 'standard', icon: '📅' }
        ]
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        response,
        chips,
        nextState,
        entities: entityExtraction.entities,
        confidence: entityExtraction.confidence,
        missingRequired: entityExtraction.missing_required
      }
    })

  } catch (error) {
    console.error('Chat API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request format', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Fixr AI Chat Endpoint',
    usage: 'POST with { message: string, conversationHistory?: string[], context?: object }'
  })
}