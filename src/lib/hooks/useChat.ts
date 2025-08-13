'use client'

import { useState, useCallback, useRef } from 'react'
import { ChatState, ChatMessage, SmartChip, JobEntities, ConversationState, UserRole, MessageFrom } from '@/lib/types/chat'

interface UseChatOptions {
  initialRole?: UserRole
  onStateChange?: (state: ChatState) => void
}

export function useChat({ initialRole = 'homeowner', onStateChange }: UseChatOptions = {}) {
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

  const sendMessage = useCallback(async (text: string) => {
    // Add user message immediately
    addMessage('user', text)
    setCurrentChips([]) // Clear chips when user sends message
    setIsLoading(true)

    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 1200))

      // Simple state machine logic (will be enhanced with real AI)
      const { currentState } = conversation

      switch (currentState) {
        case 'welcome':
          // Simple keyword detection for demo
          if (text.toLowerCase().includes('leak') || text.toLowerCase().includes('water')) {
            updateEntities({ trade_category: 'plumber' })
            addMessage('assistant', 
              "I can see you have a water issue. Let me help you get this sorted quickly.", 
              [
                { id: 'emergency', label: 'Emergency', value: 'emergency', icon: '🚨' },
                { id: 'today', label: 'Today', value: 'same_day', icon: '⚡' },
                { id: 'few_days', label: 'Few days is fine', value: 'standard', icon: '📅' }
              ]
            )
            transitionTo('triage')
          } else if (text.toLowerCase().includes('electric') || text.toLowerCase().includes('power')) {
            updateEntities({ trade_category: 'electrician' })
            addMessage('assistant', 
              "Electrical issues can be serious. How urgent is this?",
              [
                { id: 'emergency', label: 'Emergency', value: 'emergency', icon: '🚨' },
                { id: 'today', label: 'Today', value: 'same_day', icon: '⚡' },
                { id: 'few_days', label: 'Few days is fine', value: 'standard', icon: '📅' }
              ]
            )
            transitionTo('triage')
          } else {
            addMessage('assistant', 
              "Hi! I'm here to help you find the right tradesperson. What seems to be the issue?",
              [
                { id: 'plumbing', label: 'Plumbing', value: 'I have a plumbing issue', icon: '🔧' },
                { id: 'electrical', label: 'Electrical', value: 'Electrical problem', icon: '⚡' },
                { id: 'heating', label: 'Heating', value: 'Heating not working', icon: '🔥' },
                { id: 'other', label: 'Something else', value: 'Other issue', icon: '🔨' }
              ]
            )
          }
          break

        case 'triage':
          addMessage('assistant', 
            "Thanks! Can you tell me your postcode so I can find local tradespeople?",
            [
              { id: 'share_location', label: 'Share location', value: 'share_location', icon: '📍' }
            ]
          )
          transitionTo('slot_filling')
          break

        case 'slot_filling':
          // Mock postcode capture
          if (text.match(/[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}/i)) {
            updateEntities({ 
              location: { 
                postcode: text.toUpperCase().replace(/\s/g, ''),
                address: 'Sample Address'
              }
            })
            addMessage('assistant', 
              "Perfect! Based on your issue, I estimate this will cost between £80-150. Would you like me to find available tradespeople?",
              [
                { id: 'find_trades', label: 'Find tradespeople', value: 'yes', icon: '👥' },
                { id: 'get_quote', label: 'Get detailed quote first', value: 'quote', icon: '💰' }
              ]
            )
            transitionTo('price_estimate')
          } else {
            addMessage('assistant', "Could you provide a valid UK postcode? (e.g. SW1A 1AA)")
          }
          break

        case 'price_estimate':
          addMessage('assistant', 
            "Great! I've found 3 qualified tradespeople near you. They all have great reviews and can help today.",
            [
              { id: 'view_trades', label: 'View options', value: 'view', icon: '👀' },
              { id: 'book_first', label: 'Book the first available', value: 'book', icon: '⚡' }
            ]
          )
          transitionTo('matches')
          break

        default:
          addMessage('assistant', "I understand. Is there anything else I can help you with?")
      }
    } catch (error) {
      console.error('Chat error:', error)
      addMessage('assistant', "Sorry, I'm having trouble right now. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, [conversation, addMessage, transitionTo, updateEntities])

  const selectChip = useCallback(async (chip: SmartChip) => {
    // Add the chip selection as a user message
    addMessage('user', chip.label)
    setCurrentChips([])
    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 800))

      // Handle chip-specific logic
      if (['emergency', 'same_day', 'standard'].includes(chip.value)) {
        updateEntities({ urgency: chip.value as 'emergency' | 'same_day' | 'standard' })
        addMessage('assistant', 
          `Understood, this is ${chip.label.toLowerCase()}. Can you tell me your postcode so I can find local tradespeople?`,
          [
            { id: 'share_location', label: 'Share location', value: 'share_location', icon: '📍' }
          ]
        )
        transitionTo('slot_filling')
      } else if (chip.value.includes('issue') || chip.value.includes('problem')) {
        // Handle service type selection
        sendMessage(chip.value)
        return // Let sendMessage handle the flow
      } else {
        // Generic chip selection
        sendMessage(chip.value)
        return
      }
    } catch (error) {
      console.error('Chip selection error:', error)
      addMessage('assistant', "Sorry, something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, [addMessage, updateEntities, transitionTo, sendMessage])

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
    transitionTo
  }
}