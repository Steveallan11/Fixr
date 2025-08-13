import { z } from 'zod'

// Trade categories enum
export const TradeCategory = z.enum([
  'plumber',
  'electrician', 
  'roofer',
  'heating',
  'gas',
  'drainage',
  'handyman',
  'glazing',
  'locksmith',
  'appliance',
  'painter',
  'gardener'
])

// Urgency levels
export const UrgencyLevel = z.enum(['emergency', 'same_day', 'standard'])

// Triage output schema
export const TriageOutputSchema = z.object({
  trade_category: TradeCategory,
  urgency: UrgencyLevel,
  confidence: z.number().min(0).max(1),
  missing_slots: z.array(z.string()),
  followup_questions: z.array(z.string()).max(3),
  risk_flags: z.array(z.string()),
  entities: z.object({
    location: z.object({
      postcode: z.string().optional(),
      address: z.string().optional()
    }).optional(),
    symptoms: z.string().optional(),
    property_type: z.enum(['flat', 'house', 'commercial']).optional(),
    access_info: z.string().optional(),
    timeline: z.string().optional()
  }).optional()
})

// Pricing output schema
export const PricingOutputSchema = z.object({
  min_price: z.number(),
  max_price: z.number(),
  explanation: z.string(),
  breakdown: z.object({
    labour: z.number(),
    materials: z.number(),
    callout: z.number()
  }).optional(),
  factors: z.array(z.string()).optional()
})

// Entity extraction schema
export const EntityExtractionSchema = z.object({
  entities: z.object({
    trade_category: TradeCategory.optional(),
    urgency: UrgencyLevel.optional(),
    location: z.object({
      postcode: z.string().optional(),
      address: z.string().optional(),
      area: z.string().optional()
    }).optional(),
    property_type: z.enum(['flat', 'house', 'commercial']).optional(),
    symptoms: z.string().optional(),
    access: z.object({
      someone_home: z.boolean().optional(),
      key_safe: z.boolean().optional(),
      special_instructions: z.string().optional()
    }).optional(),
    constraints: z.object({
      budget_max: z.number().optional(),
      earliest_time: z.string().optional(),
      latest_time: z.string().optional(),
      pets: z.boolean().optional(),
      parking: z.string().optional()
    }).optional()
  }),
  missing_required: z.array(z.string()),
  confidence: z.number().min(0).max(1)
})

// Question generation schema
export const QuestionGenerationSchema = z.object({
  questions: z.array(z.string()).max(3),
  chips: z.array(z.object({
    id: z.string(),
    label: z.string(),
    value: z.string(),
    icon: z.string().optional()
  })).max(4),
  next_state: z.enum(['triage', 'slot_filling', 'price_estimate', 'matches']).optional()
})

export type TriageOutput = z.infer<typeof TriageOutputSchema>
export type PricingOutput = z.infer<typeof PricingOutputSchema>
export type EntityExtraction = z.infer<typeof EntityExtractionSchema>
export type QuestionGeneration = z.infer<typeof QuestionGenerationSchema>