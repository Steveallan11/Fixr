'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ChatMessage } from '@/lib/types/chat'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface ChatBubbleProps {
  message: ChatMessage
  className?: string
}

export function ChatBubble({ message, className }: ChatBubbleProps) {
  const isUser = message.from === 'user'
  const isSystem = message.from === 'system'

  if (isSystem) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="flex justify-center my-4"
      >
        <Badge variant="secondary" className="text-xs text-muted-foreground">
          {message.text}
        </Badge>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className={cn(
        'flex gap-3 max-w-[85%]',
        isUser ? 'ml-auto flex-row-reverse' : 'mr-auto',
        className
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8 mt-1 ring-2 ring-white/20">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
            F
          </AvatarFallback>
        </Avatar>
      )}
      
      <div
        className={cn(
          'px-4 py-3 rounded-2xl break-words',
          isUser 
            ? 'chat-bubble-user shadow-sm' 
            : 'chat-bubble-assistant shadow-soft'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.text}
        </p>
        
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-2 space-y-2">
            {message.attachments.map((attachment) => (
              <div key={attachment.id} className="text-xs text-muted-foreground">
                📎 {attachment.filename || 'Attachment'}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}