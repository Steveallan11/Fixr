'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Send, Mic, Paperclip, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  onSendMessage: (text: string) => void
  onAttachFile?: () => void
  onVoiceInput?: () => void
  isLoading?: boolean
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function ChatInput({
  onSendMessage,
  onAttachFile,
  onVoiceInput,
  isLoading = false,
  placeholder = "Type your message...",
  disabled = false,
  className
}: ChatInputProps) {
  const [message, setMessage] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = message.trim()
    if (trimmed && !disabled && !isLoading) {
      onSendMessage(trimmed)
      setMessage('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const adjustHeight = () => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      const scrollHeight = textarea.scrollHeight
      textarea.style.height = `${Math.min(scrollHeight, 120)}px`
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'backdrop-blur-xl bg-white/90 border border-white/40 rounded-2xl sm:rounded-3xl p-3 sm:p-6 m-2 sm:m-6 sticky bottom-2 sm:bottom-4',
        'border-white/40 shadow-2xl',
        'backdrop-blur-xl bg-white/90',
        className
      )}
    >
      <div className="flex items-end gap-2 sm:gap-4">
        {/* Attachment Button */}
        {onAttachFile && (
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={onAttachFile}
              disabled={disabled || isLoading}
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl hover:bg-blue-50 hover:text-blue-600 focus-ring shrink-0 transition-all duration-200 border border-white/30"
            >
              <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="sr-only">Attach file</span>
            </Button>
          </motion.div>
        )}

        {/* Message Input */}
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              adjustHeight()
            }}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about your repair or improvement project..."
            disabled={disabled || isLoading}
            className={cn(
              'min-h-[44px] sm:min-h-[52px] max-h-[100px] sm:max-h-[120px] py-3 sm:py-4 px-4 sm:px-6 pr-12 sm:pr-16 resize-none rounded-xl sm:rounded-2xl',
              'bg-white/80 border-2 border-white/50 focus:border-blue-200',
              'focus:bg-white/95 focus:shadow-lg',
              'placeholder:text-gray-500 text-gray-800',
              'transition-all duration-200 text-sm sm:text-base',
              'focus:ring-0 focus:outline-none'
            )}
            rows={1}
          />
          
          {/* Voice Input Button (inside textarea) */}
          {onVoiceInput && message.length === 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={onVoiceInput}
                disabled={disabled || isLoading}
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl hover:bg-blue-50 hover:text-blue-600 focus-ring transition-all duration-200"
              >
                <Mic className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Voice input</span>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Enhanced Send Button */}
        <motion.div
          whileHover={{ scale: message.trim() ? 1.05 : 1 }}
          whileTap={{ scale: message.trim() ? 0.95 : 1 }}
        >
          <Button
            onClick={handleSend}
            disabled={!message.trim() || disabled || isLoading}
            size="icon"
            className={cn(
              'h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl transition-all duration-200 focus-ring shrink-0 shadow-lg',
              message.trim() && !disabled && !isLoading
                ? 'bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white shadow-xl'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-500 cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
            ) : (
              <motion.div
                animate={message.trim() ? { x: [0, 2, 0] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Send className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.div>
            )}
            <span className="sr-only">Send message</span>
          </Button>
        </motion.div>
      </div>
      
      {/* Subtle hint text */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: message.length === 0 ? 0.6 : 0 }}
        className="text-xs text-gray-500 mt-2 sm:mt-3 text-center transition-opacity duration-300 hidden sm:block"
      >
        Press Enter to send • Shift+Enter for new line
      </motion.p>
    </motion.div>
  )
}