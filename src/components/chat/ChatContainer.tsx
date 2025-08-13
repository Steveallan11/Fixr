'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatBubble } from './ChatBubble'
import { SmartChips } from './SmartChips'
import { ChatInput } from './ChatInput'
import { ChatMessage, SmartChip } from '@/lib/types/chat'
import { cn } from '@/lib/utils'

interface ChatContainerProps {
  messages: ChatMessage[]
  currentChips?: SmartChip[]
  onSendMessage: (text: string) => void
  onSelectChip: (chip: SmartChip) => void
  onAttachFile?: () => void
  onVoiceInput?: () => void
  isLoading?: boolean
  className?: string
}

export function ChatContainer({
  messages,
  currentChips = [],
  onSendMessage,
  onSelectChip,
  onAttachFile,
  onVoiceInput,
  isLoading = false,
  className
}: ChatContainerProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'end'
    })
  }

  useEffect(() => {
    const timer = setTimeout(scrollToBottom, 100)
    return () => clearTimeout(timer)
  }, [messages, currentChips])

  // Show the most recent assistant message's chips, or current chips
  const lastAssistantMessage = messages
    .slice()
    .reverse()
    .find(m => m.from === 'assistant')
  
  const chipsToShow = lastAssistantMessage?.chipsShown || currentChips

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Messages Area */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto px-4 pt-6 pb-2 space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              layout
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <ChatBubble message={message} />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Smart Chips */}
        {chipsToShow.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.24 }}
            className="mr-auto max-w-[85%] pl-11"
          >
            <SmartChips 
              chips={chipsToShow} 
              onSelect={onSelectChip}
            />
          </motion.div>
        )}

        {/* Loading indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 max-w-[85%] mr-auto"
          >
            <div className="h-8 w-8 mt-1 rounded-full bg-muted flex items-center justify-center">
              <div className="text-xs font-medium">F</div>
            </div>
            <div className="glass-card px-4 py-3 rounded-2xl">
              <div className="flex gap-1">
                <motion.div
                  className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatInput
        onSendMessage={onSendMessage}
        onAttachFile={onAttachFile}
        onVoiceInput={onVoiceInput}
        isLoading={isLoading}
        disabled={isLoading}
      />
    </div>
  )
}