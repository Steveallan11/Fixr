'use client'

import { ChatContainer } from '@/components/chat/ChatContainer'
import { useChatAI } from '@/lib/hooks/useChatAI'

export default function ChatPage() {
  const {
    messages,
    currentChips,
    isLoading,
    sendMessage,
    selectChip,
    useRealAI
  } = useChatAI({ useRealAI: !!process.env.NEXT_PUBLIC_OPENAI_ENABLED })

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="glass-card border-b border-white/20 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <div>
            <h1 className="font-semibold text-foreground">Fixr AI</h1>
            <p className="text-xs text-muted-foreground">
              Your trade booking assistant
            </p>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground">
          {useRealAI ? 'AI Powered' : 'Demo Mode'}
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-hidden">
        <ChatContainer
          messages={messages}
          currentChips={currentChips}
          onSendMessage={sendMessage}
          onSelectChip={selectChip}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}