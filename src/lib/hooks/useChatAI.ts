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
      // Fallback to simple responses for demo without API key
      return {
        response: "I understand. How can I help you find the right tradesperson?",
        chips: [
          { id: 'yes', label: 'Yes', value: 'yes' },
          { id: 'no', label: 'No', value: 'no' }
        ],
        nextState: 'triage',
        entities: {},
        confidence: 0.5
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