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

// Helper function to transform AI responses (moved up for initialization order)
const transformString = z.string().transform((val) => {
  if (val === 'missing' || val === '' || val === null || val === undefined) {
    return undefined
  }
  return val
})

const transformBoolean = z.union([z.boolean(), z.string()]).transform((val) => {
  if (typeof val === 'boolean') return val
  if (val === 'true' || val === 'yes') return true
  if (val === 'false' || val === 'no') return false
  return undefined
})

const transformNumber = z.union([z.number(), z.string()]).transform((val) => {
  if (typeof val === 'number') return val
  const num = parseFloat(val as string)
  return isNaN(num) ? undefined : num
})

// Triage output schema with flexible parsing
export const TriageOutputSchema = z.object({
  trade_category: z.union([TradeCategory, transformString]).transform(val => val || 'handyman'),
  urgency: z.union([UrgencyLevel, transformString]).transform(val => val || 'standard'),
  confidence: z.number().min(0).max(1).default(0.5),
  missing_slots: z.array(z.string()).default([]),
  followup_questions: z.array(z.string()).max(3).default([]),
  risk_flags: z.array(z.string()).default([]),
  entities: z.object({
    location: z.object({
      postcode: transformString.optional(),
      address: transformString.optional()
    }).optional(),
    symptoms: transformString.optional(),
    property_type: z.union([
      z.enum(['flat', 'house', 'commercial']), 
      transformString
    ]).optional(),
    access_info: transformString.optional(),
    timeline: transformString.optional()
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


// Entity extraction schema with flexible parsing
export const EntityExtractionSchema = z.object({
  entities: z.object({
    trade_category: z.union([TradeCategory, transformString]).optional(),
    urgency: z.union([UrgencyLevel, transformString]).optional(),
    location: z.object({
      postcode: transformString.optional(),
      address: transformString.optional(),
      area: transformString.optional()
    }).optional(),
    property_type: z.union([
      z.enum(['flat', 'house', 'commercial']), 
      transformString
    ]).optional(),
    symptoms: transformString.optional(),
    access: z.object({
      someone_home: transformBoolean.optional(),
      key_safe: transformBoolean.optional(),
      special_instructions: transformString.optional()
    }).optional(),
    constraints: z.object({
      budget_max: transformNumber.optional(),
      earliest_time: transformString.optional(),
      latest_time: transformString.optional(),
      pets: transformBoolean.optional(),
      parking: transformString.optional()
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