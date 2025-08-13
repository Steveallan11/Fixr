import OpenAI from 'openai'
import { 
  TriageOutputSchema, 
  PricingOutputSchema, 
  EntityExtractionSchema,
  QuestionGenerationSchema,
  type TriageOutput,
  type PricingOutput,
  type EntityExtraction,
  type QuestionGeneration
} from './schemas'
import { 
  TRIAGE_SYSTEM_PROMPT,
  ENTITY_EXTRACTION_PROMPT,
  PRICING_SYSTEM_PROMPT,
  QUESTION_GENERATION_PROMPT
} from './prompts'

// Lazy OpenAI client initialization
function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OpenAI API key not configured')
  }
  return new OpenAI({ apiKey })
}

export class FixrAI {
  private static instance: FixrAI
  
  static getInstance(): FixrAI {
    if (!FixrAI.instance) {
      FixrAI.instance = new FixrAI()
    }
    return FixrAI.instance
  }

  /**
   * Perform initial triage on user's issue description
   */
  async triage(userMessage: string, conversationHistory: string[] = []): Promise<TriageOutput> {
    const context = conversationHistory.length > 0 
      ? `Previous context: ${conversationHistory.join('\n')}\n\n`
      : ''

    const prompt = `${context}User message: "${userMessage}"

Analyze this message and classify the trade issue. Return JSON with the exact schema:
{
  "trade_category": "plumber|electrician|roofer|heating|gas|drainage|handyman|glazing|locksmith|appliance|painter|gardener",
  "urgency": "emergency|same_day|standard", 
  "confidence": 0.0-1.0,
  "missing_slots": ["array of missing required info"],
  "followup_questions": ["max 3 questions"],
  "risk_flags": ["safety concerns if any"],
  "entities": {
    "location": {"postcode": "if mentioned", "address": "if mentioned"},
    "symptoms": "description of issue",
    "property_type": "flat|house|commercial if mentioned",
    "access_info": "access details if mentioned",
    "timeline": "timing preferences if mentioned"
  }
}`

    try {
      const completion = await getOpenAIClient().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: TRIAGE_SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 1000,
        response_format: { type: 'json_object' }
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No response from OpenAI')

      const parsed = JSON.parse(content)
      return TriageOutputSchema.parse(parsed)
    } catch (error) {
      console.error('Triage AI error:', error)
      // Fallback for demo
      return {
        trade_category: 'handyman',
        urgency: 'standard',
        confidence: 0.5,
        missing_slots: ['location', 'symptoms'],
        followup_questions: ['What exactly needs to be fixed?', 'What\'s your postcode?'],
        risk_flags: [],
        entities: {}
      }
    }
  }

  /**
   * Extract entities from conversation
   */
  async extractEntities(conversationHistory: string[]): Promise<EntityExtraction> {
    const conversation = conversationHistory.join('\n')
    
    const prompt = `Conversation history:
${conversation}

Extract all entities mentioned for trade booking. Return JSON schema:
{
  "entities": {
    "trade_category": "if clear",
    "urgency": "if mentioned", 
    "location": {"postcode": "UK format", "address": "full address", "area": "city/town"},
    "property_type": "flat|house|commercial",
    "symptoms": "problem description",
    "access": {"someone_home": true/false, "key_safe": true/false, "special_instructions": "text"},
    "constraints": {"budget_max": number, "earliest_time": "date/time", "pets": true/false, "parking": "details"}
  },
  "missing_required": ["array of missing essential fields"],
  "confidence": 0.0-1.0
}`

    try {
      const completion = await getOpenAIClient().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: ENTITY_EXTRACTION_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        max_tokens: 800,
        response_format: { type: 'json_object' }
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No response from OpenAI')

      const parsed = JSON.parse(content)
      return EntityExtractionSchema.parse(parsed)
    } catch (error) {
      console.error('Entity extraction error:', error)
      return {
        entities: {},
        missing_required: ['trade_category', 'location', 'symptoms'],
        confidence: 0.3
      }
    }
  }

  /**
   * Calculate pricing estimate
   */
  async calculatePricing(
    tradeCategory: string, 
    urgency: string, 
    symptoms: string,
    location?: string
  ): Promise<PricingOutput> {
    const prompt = `Calculate pricing for UK trade service:
- Trade: ${tradeCategory}
- Urgency: ${urgency}
- Issue: ${symptoms}
- Location: ${location || 'Standard UK'}

Return JSON with transparent pricing:
{
  "min_price": number,
  "max_price": number, 
  "explanation": "brief explanation of pricing",
  "breakdown": {"labour": number, "materials": number, "callout": number},
  "factors": ["pricing factors applied"]
}`

    try {
      const completion = await getOpenAIClient().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: PRICING_SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.1,
        max_tokens: 600,
        response_format: { type: 'json_object' }
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No response from OpenAI')

      const parsed = JSON.parse(content)
      return PricingOutputSchema.parse(parsed)
    } catch (error) {
      console.error('Pricing AI error:', error)
      return {
        min_price: 80,
        max_price: 200,
        explanation: 'Standard rate for general trade services',
        breakdown: { labour: 120, materials: 50, callout: 30 }
      }
    }
  }

  /**
   * Generate follow-up questions
   */
  async generateQuestions(
    missingInfo: string[],
    tradeCategory: string,
    conversationHistory: string[]
  ): Promise<QuestionGeneration> {
    const context = conversationHistory.join('\n')
    
    const prompt = `Context: ${context}

Missing information: ${missingInfo.join(', ')}
Trade category: ${tradeCategory}

Generate helpful questions to gather the missing info. Return JSON:
{
  "questions": ["max 3 conversational questions"],
  "chips": [{"id": "unique", "label": "tap text", "value": "response", "icon": "emoji"}],
  "next_state": "triage|slot_filling|price_estimate|matches"
}`

    try {
      const completion = await getOpenAIClient().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: QUESTION_GENERATION_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.4,
        max_tokens: 600,
        response_format: { type: 'json_object' }
      })

      const content = completion.choices[0]?.message?.content
      if (!content) throw new Error('No response from OpenAI')

      const parsed = JSON.parse(content)
      return QuestionGenerationSchema.parse(parsed)
    } catch (error) {
      console.error('Question generation error:', error)
      return {
        questions: ['Could you tell me a bit more about the issue?'],
        chips: [
          { id: 'yes', label: 'Yes', value: 'yes' },
          { id: 'no', label: 'No', value: 'no' }
        ]
      }
    }
  }

  /**
   * Generate conversational response
   */
  async generateResponse(
    userMessage: string,
    conversationHistory: string[],
    systemContext?: string
  ): Promise<string> {
    const context = conversationHistory.length > 0 
      ? conversationHistory.join('\n')
      : ''

    const systemPrompt = `You are Fixr AI, a helpful UK trade booking assistant. 
Keep responses conversational, helpful, and concise. Use UK terminology.
${systemContext ? `\nContext: ${systemContext}` : ''}

Guidelines:
- Be friendly but professional
- Ask one thing at a time
- Use UK spelling and terms
- Keep responses under 50 words when possible
- Focus on gathering essential info for trade booking`

    try {
      const completion = await getOpenAIClient().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'assistant', content: context },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 150
      })

      return completion.choices[0]?.message?.content || 
        'I understand. How can I help you find the right tradesperson?'
    } catch (error) {
      console.error('Response generation error:', error)
      return 'I understand. How can I help you find the right tradesperson?'
    }
  }
}

// Export singleton instance
export const fixrAI = FixrAI.getInstance()