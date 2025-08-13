'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MessageSquare, Zap, Shield, Clock } from 'lucide-react'

export default function Home() {
  const router = useRouter()

  // Auto-redirect to chat for demo
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/chat')
    }, 3000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <div className="w-16 h-16 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-6">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Fixr</h1>
          <p className="text-xl text-muted-foreground">
            AI-powered trade booking assistant
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass-card p-4 text-center">
            <MessageSquare className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Chat First</p>
          </div>
          <div className="glass-card p-4 text-center">
            <Zap className="h-6 w-6 mx-auto mb-2 text-accent" />
            <p className="text-sm font-medium">Instant Quotes</p>
          </div>
          <div className="glass-card p-4 text-center">
            <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Verified Trades</p>
          </div>
          <div className="glass-card p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-accent" />
            <p className="text-sm font-medium">Same Day</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Button
            onClick={() => router.push('/chat')}
            size="lg"
            className="mb-4 text-lg px-8 py-6 rounded-2xl"
          >
            Start Chat
            <MessageSquare className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-sm text-muted-foreground">
            Redirecting automatically in a few seconds...
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
