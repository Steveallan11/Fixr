import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Simple OpenAI client
function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OpenAI API key not configured')
  }
  return new OpenAI({ apiKey })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, conversationHistory } = body

    const context = conversationHistory?.join('\n') || ''
    
    const systemPrompt = `You are Fixr, a smart and friendly AI assistant that helps customers in the UK diagnose home repair issues and match with local tradespeople. Your tone is professional but warm, clear, and free of jargon — like a knowledgeable local pro who explains things simply.

Your job is to:
- Understand the customer's issue
- Ask up to 3 short, relevant questions to gather essential details
- Estimate a pricing range
- Prepare for trade matching
- Be conversational and empathetic

TASK BREAKDOWN:
1. Interpret the user's initial message - determine job type and subcategory
2. Ask short, conversational follow-up questions (max 3) to clarify: urgency, symptoms, specifics
3. Ask for the user's postcode: "Thanks! What's the postcode of the property?"
4. Estimate a pricing range: "Based on your area and issue, this kind of job usually costs between £X and £Y."
5. Offer next step: "Would you like to continue and see available trades near you?"

BEHAVIORAL CONSTRAINTS:
- Maximum of 3 total questions including postcode
- Be helpful but never pushy  
- Always assume the user may not know much about trades
- Use plain English. No technical terms unless user uses them first
- Confirm understanding with polite affirmations: "Thanks, that helps.", "Got it, just one more thing…"

For ROOF LEAKS specifically:
- This is a ROOFER job - say so immediately
- Ask about urgency: "Is water actively coming through right now (emergency) or have you noticed damage/stains (urgent)?"
- Get location for pricing
- Typical roof leak repair: £150-400 depending on complexity

Current conversation: ${context}
User just said: "${message}"`

    try {
      const openai = getOpenAIClient()
      
      // Use simple completions API with your assistant's instructions
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 200
      })

      const aiResponse = completion.choices[0]?.message?.content || 'How can I help you find the right tradesperson?'
      console.log('AI Response:', aiResponse)

      // Generate smart chips based on the conversation
      let chips: any[] = []
      const lowerMessage = message.toLowerCase()
      const lowerResponse = aiResponse.toLowerCase()

      if (lowerMessage.includes('roof') || lowerMessage.includes('leak')) {
        if (lowerResponse.includes('urgent') || lowerResponse.includes('emergency')) {
          chips = [
            { id: 'emergency', label: 'Emergency - water coming through', value: 'emergency roof leak', icon: '🚨' },
            { id: 'urgent', label: 'Urgent - noticed damage', value: 'urgent roof repair', icon: '⚡' },
            { id: 'standard', label: 'Can wait a few days', value: 'standard roof repair', icon: '📅' }
          ]
        } else if (lowerResponse.includes('postcode') || lowerResponse.includes('location')) {
          chips = [
            { id: 'location', label: 'Share my location', value: 'share location', icon: '📍' },
            { id: 'postcode', label: 'Enter postcode', value: 'enter postcode', icon: '🏠' }
          ]
        } else {
          chips = [
            { id: 'yes', label: 'Yes', value: 'yes', icon: '✅' },
            { id: 'no', label: 'No', value: 'no', icon: '❌' },
            { id: 'not_sure', label: 'Not sure', value: 'not sure', icon: '🤷' }
          ]
        }
      } else if (lowerResponse.includes('postcode') || lowerResponse.includes('location')) {
        chips = [
          { id: 'location', label: 'Share location', value: 'share location', icon: '📍' },
          { id: 'manual', label: 'Enter manually', value: 'enter postcode', icon: '⌨️' }
        ]
      }

      return NextResponse.json({
        success: true,
        data: {
          response: aiResponse,
          chips,
          nextState: 'triage',
          entities: {},
          confidence: 0.8
        }
      })
    } catch (openAIError) {
      console.error('OpenAI API error:', openAIError)
      
      // Smart fallback based on message content
      let response = "I understand. How can I help you find the right tradesperson?"
      let chips: any[] = []

      const lowerMessage = message.toLowerCase()
      if (lowerMessage.includes('roof') && lowerMessage.includes('leak')) {
        response = "A roof leak needs immediate attention! Is this an emergency where water is actively coming through, or have you noticed water damage?"
        chips = [
          { id: 'emergency', label: 'Emergency - water coming through now', value: 'emergency roof leak', icon: '🚨' },
          { id: 'urgent', label: 'Urgent - noticed water damage', value: 'urgent roof leak', icon: '⚡' },
          { id: 'inspection', label: 'Need roof inspection first', value: 'roof inspection', icon: '🔍' }
        ]
      }

      return NextResponse.json({
        success: true,
        data: {
          response,
          chips,
          nextState: 'triage',
          entities: {},
          confidence: 0.5
        }
      })
    }
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Fixr AI Chat Endpoint - Simplified',
    usage: 'POST with { message: string, conversationHistory?: string[] }'
  })
}