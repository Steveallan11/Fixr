'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChatContainer } from '@/components/chat/ChatContainer'
import { useChatAI } from '@/lib/hooks/useChatAI'
import { useAuth } from '@/lib/hooks/useAuth'
import { AuthModal } from '@/components/auth/AuthModal'
import { Button } from '@/components/ui/button'
import { User, LogOut, Sparkles, Zap } from 'lucide-react'

export default function ChatPage() {
  const { user, profile, loading, signOut } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  
  const {
    messages,
    currentChips,
    isLoading,
    sendMessage,
    selectChip,
    useRealAI
  } = useChatAI({ 
    initialRole: profile?.role || 'homeowner',
    useRealAI: true 
  })

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50/30 via-white/50 to-green-50/30">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-100/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-green-100/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Modern Header */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="backdrop-blur-xl bg-white/80 border border-white/30 border-b border-white/30 p-3 sm:p-4 mx-2 sm:mx-4 mt-2 sm:mt-4 rounded-xl sm:rounded-2xl shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
              </motion.div>
              
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent truncate">
                  Fixr AI Assistant
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-2">
                  {user ? (
                    <>
                      <span className="truncate">Hi {profile?.displayName || user.email?.split('@')[0]}!</span>
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                        Connected
                      </span>
                    </>
                  ) : (
                    <span className="truncate">Your intelligent trade booking assistant</span>
                  )}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-green-50 border border-white/50">
                <Zap className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">
                  {useRealAI ? 'AI Powered' : 'Demo Mode'}
                </span>
              </div>
              
              {user ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleSignOut}
                    className="h-8 w-8 sm:h-10 sm:w-10 px-0 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                  >
                    <LogOut className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowAuthModal(true)}
                    className="h-8 sm:h-10 px-2 sm:px-4 rounded-xl backdrop-blur-xl bg-white/80 border border-white/30 hover:bg-white/20 transition-all duration-200 text-xs sm:text-sm"
                  >
                    <User className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                    <span className="hidden sm:inline">Sign In</span>
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </motion.header>

        {/* Enhanced Chat Area */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex-1 overflow-hidden p-2 sm:p-4"
        >
          <div className="h-full backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl sm:rounded-3xl border border-white/30 shadow-2xl overflow-hidden">
            <ChatContainer
              messages={messages}
              currentChips={currentChips}
              onSendMessage={sendMessage}
              onSelectChip={selectChip}
              isLoading={isLoading}
            />
          </div>
        </motion.div>
      </div>

      {/* Enhanced Authentication Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  )
}