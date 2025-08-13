import { NextRequest, NextResponse } from 'next/server'
import { fixrAI } from '@/lib/ai/openai'
import { z } from 'zod'

const PricingRequestSchema = z.object({
  tradeCategory: z.string(),
  urgency: z.enum(['emergency', 'same_day', 'standard']).default('standard'),
  symptoms: z.string(),
  location: z.string().optional(),
  propertyType: z.enum(['flat', 'house', 'commercial']).optional(),
  additionalInfo: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      tradeCategory, 
      urgency, 
      symptoms, 
      location, 
      propertyType
    } = PricingRequestSchema.parse(body)

    // Calculate AI-powered pricing
    const pricing = await fixrAI.calculatePricing(
      tradeCategory,
      urgency,
      symptoms,
      location
    )

    // Add property type adjustment
    const adjustedPricing = { ...pricing }
    if (propertyType === 'commercial') {
      adjustedPricing.min_price = Math.round(pricing.min_price * 1.3)
      adjustedPricing.max_price = Math.round(pricing.max_price * 1.5)
      adjustedPricing.explanation += ' (Commercial property rates applied)'
    }

    // Generate pricing explanation
    const explanation = `Based on your ${tradeCategory} ${urgency === 'emergency' ? 'emergency' : 'issue'}, here's what you can expect:`

    return NextResponse.json({
      success: true,
      data: {
        ...adjustedPricing,
        trade_category: tradeCategory,
        urgency,
        location_factor: location?.includes('London') ? 1.2 : 1.0,
        explanation: explanation,
        next_steps: [
          'Get matched with local tradespeople',
          'Book an available time slot',
          'Secure payment in escrow'
        ]
      }
    })

  } catch (error) {
    console.error('Pricing API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid pricing request', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to calculate pricing' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Fixr AI Pricing Endpoint',
    usage: 'POST with { tradeCategory: string, urgency?: string, symptoms: string, location?: string }'
  })
}