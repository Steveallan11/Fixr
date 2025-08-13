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
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className={cn(
        'glass-card p-4 m-4 sticky bottom-4',
        'border-white/30 shadow-glass',
        className
      )}
    >
      <div className="flex items-end gap-3">
        {/* Attachment Button */}
        {onAttachFile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onAttachFile}
            disabled={disabled || isLoading}
            className="h-10 w-10 rounded-full hover:bg-white/20 focus-ring shrink-0"
          >
            <Paperclip className="h-5 w-5" />
            <span className="sr-only">Attach file</span>
          </Button>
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
            placeholder={placeholder}
            disabled={disabled || isLoading}
            className={cn(
              'min-h-[44px] max-h-[120px] py-3 pr-12 resize-none',
              'bg-white/50 border-white/30 focus:bg-white/70',
              'placeholder:text-muted-foreground/70 focus-ring',
              'transition-all duration-200'
            )}
            rows={1}
          />
          
          {/* Voice Input Button (inside textarea) */}
          {onVoiceInput && message.length === 0 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onVoiceInput}
              disabled={disabled || isLoading}
              className="absolute right-2 top-2 h-8 w-8 rounded-full hover:bg-white/20 focus-ring"
            >
              <Mic className="h-4 w-4" />
              <span className="sr-only">Voice input</span>
            </Button>
          )}
        </div>

        {/* Send Button */}
        <Button
          onClick={handleSend}
          disabled={!message.trim() || disabled || isLoading}
          size="icon"
          className={cn(
            'h-10 w-10 rounded-full bg-primary hover:bg-primary/90',
            'transition-all duration-200 focus-ring shrink-0',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5" />
          )}
          <span className="sr-only">Send message</span>
        </Button>
      </div>
    </motion.div>
  )
}