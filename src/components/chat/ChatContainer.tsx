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
        className="flex-1 overflow-y-auto px-3 sm:px-6 pt-4 sm:pt-8 pb-4 space-y-4 sm:space-y-6 scroll-smooth"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(156, 163, 175, 0.3) transparent' }}
      >
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl flex items-center justify-center mb-6 shadow-2xl"
            >
              <span className="text-white text-3xl">👋</span>
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Hi! I'm your AI trade assistant
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              Tell me about any home repairs or improvements you need, and I'll help you find the right tradesperson.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-6 sm:mt-8 flex flex-wrap gap-2 justify-center px-4"
            >
              {["I have a leak", "Need an electrician", "Bathroom renovation", "Emergency repair"].map((example, i) => (
                <motion.button
                  key={example}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                  onClick={() => onSendMessage(example)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 hover:from-blue-100 hover:to-green-100 border border-white/50 text-gray-700 text-xs sm:text-sm font-medium transition-all duration-200 hover:shadow-lg active:bg-gradient-to-r active:from-blue-100 active:to-green-100"
                >
                  {example}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}

        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ 
                duration: 0.4, 
                ease: "easeOut",
                delay: index * 0.05
              }}
              layout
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
            className="mr-auto max-w-[90%] sm:max-w-[85%] pl-8 sm:pl-11"
          >
            <SmartChips 
              chips={chipsToShow} 
              onSelect={onSelectChip}
            />
          </motion.div>
        )}

        {/* Enhanced Loading indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 sm:gap-4 max-w-[90%] sm:max-w-[85%] mr-auto"
          >
            <motion.div 
              className="h-8 w-8 sm:h-10 sm:w-10 mt-1 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center shadow-lg"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
            >
              <div className="text-white font-bold text-xs sm:text-sm">F</div>
            </motion.div>
            <div className="backdrop-blur-xl bg-white/80 border border-white/20 px-3 sm:px-5 py-3 sm:py-4 rounded-xl sm:rounded-2xl shadow-lg border border-white/30">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <motion.div
                    className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                    animate={{ 
                      scale: [0.8, 1.2, 0.8],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}
                  />
                  <motion.div
                    className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                    animate={{ 
                      scale: [0.8, 1.2, 0.8],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                    animate={{ 
                      scale: [0.8, 1.2, 0.8],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
                  />
                </div>
                <span className="text-gray-600 text-xs sm:text-sm font-medium ml-1">AI is thinking...</span>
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