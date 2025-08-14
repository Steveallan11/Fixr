'use client'

import { useState, useCallback, useRef } from 'react'
import { ChatState, ChatMessage, SmartChip, JobEntities, ConversationState, UserRole, MessageFrom } from '@/lib/types/chat'

interface UseChatAIOptions {
  initialRole?: UserRole
  onStateChange?: (state: ChatState) => void
  useRealAI?: boolean
}

export function useChatAI({ 
  initialRole = 'homeowner', 
  onStateChange,
  useRealAI = true 
}: UseChatAIOptions = {}) {
  const [conversation, setConversation] = useState<ConversationState>(() => ({
    id: `conv_${Date.now()}`,
    userId: 'user_demo',
    role: initialRole,
    currentState: 'welcome',
    entities: {},
    messages: [],
    startedAt: Date.now(),
    lastActivity: Date.now()
  }))

  const [isLoading, setIsLoading] = useState(false)
  const [currentChips, setCurrentChips] = useState<SmartChip[]>([])
  const messageIdCounter = useRef(0)

  const generateMessageId = () => `msg_${Date.now()}_${++messageIdCounter.current}`

  const addMessage = useCallback((from: MessageFrom, text: string, chipsShown?: SmartChip[]) => {
    const message: ChatMessage = {
      id: generateMessageId(),
      from,
      text,
      timestamp: Date.now(),
      chipsShown
    }

    setConversation(prev => ({
      ...prev,
      messages: [...prev.messages, message],
      lastActivity: Date.now()
    }))

    if (chipsShown) {
      setCurrentChips(chipsShown)
    }

    return message
  }, [])

  const transitionTo = useCallback((newState: ChatState) => {
    setConversation(prev => ({
      ...prev,
      currentState: newState,
      lastActivity: Date.now()
    }))
    onStateChange?.(newState)
  }, [onStateChange])

  const updateEntities = useCallback((newEntities: Partial<JobEntities>) => {
    setConversation(prev => ({
      ...prev,
      entities: { ...prev.entities, ...newEntities },
      lastActivity: Date.now()
    }))
  }, [])

  const getConversationHistory = useCallback(() => {
    return conversation.messages.map(msg => 
      `${msg.from}: ${msg.text}`
    )
  }, [conversation.messages])

  const callAIEndpoint = useCallback(async (message: string) => {
    if (!useRealAI) {
      // Intelligent demo mode responses
      const lowerMessage = message.toLowerCase()
      
      // Roof issues
      if (lowerMessage.includes('roof') || lowerMessage.includes('leak') || lowerMessage.includes('water')) {
        if (lowerMessage.includes('leak')) {
          return {
            response: "A roof leak needs immediate attention! I can help you find a qualified roofer. Is this an emergency situation where water is actively coming through, or is it a slower leak you've noticed?",
            chips: [
              { id: 'emergency', label: 'Emergency - water coming through now', value: 'emergency roof leak', icon: '🚨' },
              { id: 'urgent', label: 'Urgent - noticed water damage', value: 'urgent roof leak', icon: '⚡' },
              { id: 'inspection', label: 'Need roof inspection first', value: 'roof inspection', icon: '🔍' }
            ],
            nextState: 'triage',
            entities: { trade_category: 'roofer', urgency: 'emergency' },
            confidence: 0.9
          }
        }
        return {
          response: "I can help you find a roofer for your roof issue. What specific problem are you experiencing?",
          chips: [
            { id: 'leak', label: 'Water leak', value: 'roof is leaking', icon: '💧' },
            { id: 'damage', label: 'Visible damage', value: 'roof damage', icon: '🏠' },
            { id: 'maintenance', label: 'General maintenance', value: 'roof maintenance', icon: '🔧' }
          ],
          nextState: 'triage',
          entities: { trade_category: 'roofer' },
          confidence: 0.85
        }
      }
      
      // Plumbing issues
      if (lowerMessage.includes('plumb') || lowerMessage.includes('pipe') || lowerMessage.includes('tap') || lowerMessage.includes('drain')) {
        return {
          response: "I'll help you find a qualified plumber. What's the specific plumbing issue you're dealing with?",
          chips: [
            { id: 'leak', label: 'Pipe leak', value: 'pipe leaking', icon: '💧' },
            { id: 'blocked', label: 'Blocked drain/toilet', value: 'blocked drain', icon: '🚫' },
            { id: 'no_water', label: 'No hot water', value: 'no hot water', icon: '❄️' },
            { id: 'repair', label: 'Tap/fixture repair', value: 'tap repair', icon: '🔧' }
          ],
          nextState: 'triage',
          entities: { trade_category: 'plumber' },
          confidence: 0.9
        }
      }
      
      // Electrical issues
      if (lowerMessage.includes('electric') || lowerMessage.includes('power') || lowerMessage.includes('light') || lowerMessage.includes('socket')) {
        return {
          response: "Electrical issues require a qualified electrician. What electrical problem are you experiencing?",
          chips: [
            { id: 'no_power', label: 'No power/tripped fuse', value: 'no power', icon: '⚡' },
            { id: 'lights', label: 'Lights not working', value: 'lights broken', icon: '💡' },
            { id: 'socket', label: 'Socket/outlet issue', value: 'socket problem', icon: '🔌' },
            { id: 'installation', label: 'New installation', value: 'electrical installation', icon: '🔧' }
          ],
          nextState: 'triage',
          entities: { trade_category: 'electrician' },
          confidence: 0.9
        }
      }
      
      // Heating issues
      if (lowerMessage.includes('heat') || lowerMessage.includes('boiler') || lowerMessage.includes('radiator') || lowerMessage.includes('cold')) {
        return {
          response: "I can help you find a heating engineer. What's wrong with your heating system?",
          chips: [
            { id: 'no_heating', label: 'No heating at all', value: 'no heating', icon: '❄️' },
            { id: 'boiler', label: 'Boiler problems', value: 'boiler issue', icon: '🔥' },
            { id: 'radiator', label: 'Radiator not working', value: 'radiator problem', icon: '🌡️' },
            { id: 'service', label: 'Service/maintenance', value: 'heating service', icon: '🔧' }
          ],
          nextState: 'triage',
          entities: { trade_category: 'heating' },
          confidence: 0.9
        }
      }
      
      // Emergency/urgency detection
      if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('asap') || lowerMessage.includes('now')) {
        return {
          response: "I understand this is urgent! Let me help you find someone who can assist immediately. What type of emergency are you dealing with?",
          chips: [
            { id: 'water_leak', label: 'Water leak emergency', value: 'emergency water leak', icon: '💧' },
            { id: 'power_out', label: 'Power/electrical emergency', value: 'electrical emergency', icon: '⚡' },
            { id: 'heating_out', label: 'No heating emergency', value: 'heating emergency', icon: '❄️' },
            { id: 'security', label: 'Lock/security issue', value: 'locksmith emergency', icon: '🔒' }
          ],
          nextState: 'emergency_triage',
          entities: { urgency: 'emergency' },
          confidence: 0.95
        }
      }
      
      // Follow-up questions for more details
      if (conversation.entities.trade_category && !conversation.entities.location) {
        return {
          response: `Great, I understand you need a ${conversation.entities.trade_category}. To find the best local professionals, what's your postcode or area?`,
          chips: [
            { id: 'location', label: 'Share my location', value: 'share location', icon: '📍' },
            { id: 'postcode', label: 'Enter postcode', value: 'enter postcode', icon: '🏠' },
            { id: 'price_first', label: 'Get price estimate first', value: 'get price', icon: '💷' }
          ],
          nextState: 'location_gathering',
          entities: {},
          confidence: 0.8
        }
      }
      
      // Default intelligent response
      return {
        response: "I'd like to understand your situation better so I can find the right professional for you. Could you tell me more about what needs to be fixed or repaired?",
        chips: [
          { id: 'plumbing', label: 'Plumbing issue', value: 'plumbing problem', icon: '🔧' },
          { id: 'electrical', label: 'Electrical problem', value: 'electrical issue', icon: '⚡' },
          { id: 'heating', label: 'Heating/gas issue', value: 'heating problem', icon: '🔥' },
          { id: 'structural', label: 'Building/structural', value: 'building repair', icon: '🏠' },
          { id: 'other', label: 'Something else', value: 'other repair', icon: '🔨' }
        ],
        nextState: 'triage',
        entities: {},
        confidence: 0.7
      }
    }

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          conversationHistory: getConversationHistory(),
          context: {
            currentState: conversation.currentState,
            entities: conversation.entities,
            userRole: conversation.role
          }
        })
      })

      if (!response.ok) {
        throw new Error(`AI API error: ${response.status}`)
      }

      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('AI API call failed:', error)
      // Fallback response
      return {
        response: "I'm having trouble processing that right now. Could you try rephrasing?",
        chips: [
          { id: 'retry', label: 'Try again', value: 'retry', icon: '🔄' }
        ],
        nextState: conversation.currentState,
        entities: conversation.entities,
        confidence: 0.3
      }
    }
  }, [useRealAI, conversation, getConversationHistory])

  const sendMessage = useCallback(async (text: string) => {
    // Add user message immediately
    addMessage('user', text)
    setCurrentChips([]) // Clear chips when user sends message
    setIsLoading(true)

    try {
      // Call AI API
      const aiResponse = await callAIEndpoint(text)
      
      // Update entities with AI extraction
      if (aiResponse.entities) {
        updateEntities(aiResponse.entities)
      }

      // Transition state if suggested
      if (aiResponse.nextState && aiResponse.nextState !== conversation.currentState) {
        transitionTo(aiResponse.nextState as ChatState)
      }

      // Add AI response with chips
      addMessage('assistant', aiResponse.response, aiResponse.chips || [])

    } catch (error) {
      console.error('Chat error:', error)
      addMessage('assistant', "Sorry, I'm having trouble right now. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, [conversation, addMessage, callAIEndpoint, updateEntities, transitionTo])

  const selectChip = useCallback(async (chip: SmartChip) => {
    // Add the chip selection as a user message
    addMessage('user', chip.label)
    setCurrentChips([])
    setIsLoading(true)

    try {
      // Process chip selection through AI
      const aiResponse = await callAIEndpoint(chip.value)
      
      // Update entities if provided
      if (aiResponse.entities) {
        updateEntities(aiResponse.entities)
      }

      // Handle specific chip actions
      if (chip.value === 'share_location') {
        // Request geolocation or show postcode input
        addMessage('assistant', 
          "Please share your postcode so I can find local tradespeople.",
          [
            { id: 'postcode_input', label: 'Enter postcode', value: 'postcode_input', icon: '📍' }
          ]
        )
      } else if (chip.value === 'get_price') {
        // Trigger pricing calculation
        if (conversation.entities.trade_category) {
          try {
            const pricingResponse = await fetch('/api/ai/pricing', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                tradeCategory: conversation.entities.trade_category,
                urgency: conversation.entities.urgency || 'standard',
                symptoms: conversation.entities.symptoms || 'General issue',
                location: conversation.entities.location?.postcode
              })
            })
            
            if (pricingResponse.ok) {
              const pricingData = await pricingResponse.json()
              addMessage('assistant', 
                `£${pricingData.data.min_price}-${pricingData.data.max_price} ${pricingData.data.explanation}`,
                [
                  { id: 'find_trades', label: 'Find tradespeople', value: 'find_trades', icon: '👥' },
                  { id: 'book_now', label: 'Book now', value: 'book_now', icon: '⚡' }
                ]
              )
              transitionTo('price_estimate')
            } else {
              throw new Error('Pricing failed')
            }
          } catch {
            addMessage('assistant', 'I can provide a quote once I know more about your issue.')
          }
        }
      } else {
        // Standard AI response to chip selection
        addMessage('assistant', aiResponse.response, aiResponse.chips || [])
        
        if (aiResponse.nextState && aiResponse.nextState !== conversation.currentState) {
          transitionTo(aiResponse.nextState as ChatState)
        }
      }
    } catch (error) {
      console.error('Chip selection error:', error)
      addMessage('assistant', "I understand. How can I help you further?")
    } finally {
      setIsLoading(false)
    }
  }, [conversation, addMessage, callAIEndpoint, updateEntities, transitionTo])

  // Initialize with welcome message
  useState(() => {
    if (conversation.messages.length === 0) {
      setTimeout(() => {
        addMessage('assistant', 
          "Hi! I'm Fixr AI. I'll help you find the right tradesperson quickly. What's the issue you need help with?",
          [
            { id: 'plumbing', label: 'Plumbing', value: 'I have a plumbing issue', icon: '🔧' },
            { id: 'electrical', label: 'Electrical', value: 'Electrical problem', icon: '⚡' },
            { id: 'heating', label: 'Heating', value: 'Heating not working', icon: '🔥' },
            { id: 'other', label: 'Something else', value: 'Other issue', icon: '🔨' }
          ]
        )
      }, 500)
    }
  })

  return {
    conversation,
    messages: conversation.messages,
    currentChips,
    isLoading,
    sendMessage,
    selectChip,
    updateEntities,
    transitionTo,
    // Expose AI capabilities
    useRealAI
  }
}