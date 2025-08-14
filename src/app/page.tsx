'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MessageSquare, Zap, Shield, Clock, ArrowRight, Sparkles, Users, Star } from 'lucide-react'

const FEATURES = [
  {
    icon: MessageSquare,
    title: "Chat First",
    description: "Natural conversation with AI",
    color: "text-blue-500"
  },
  {
    icon: Zap,
    title: "Instant Quotes",
    description: "Get pricing in seconds",
    color: "text-yellow-500"
  },
  {
    icon: Shield,
    title: "Verified Trades",
    description: "Only trusted professionals",
    color: "text-green-500"
  },
  {
    icon: Clock,
    title: "Same Day Service",
    description: "Emergency repairs available",
    color: "text-orange-500"
  }
]

const STATS = [
  { value: "1000+", label: "Verified Tradespeople" },
  { value: "50k+", label: "Jobs Completed" },
  { value: "4.9/5", label: "Average Rating" }
]

export default function Home() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(10)

  // Auto-redirect countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      router.push('/chat')
    }
  }, [countdown, router])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full bg-green-100 opacity-50 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-yellow-50 opacity-30 blur-3xl" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col"
      >
        {/* Header */}
        <motion.header variants={itemVariants} className="p-6">
          <nav className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Fixr
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <a href="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</a>
              <a href="/how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors">How It Works</a>
              <a href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            </div>
            <Button 
              variant="outline" 
              onClick={() => router.push('/chat')}
              className="backdrop-blur-xl bg-white/80 border border-white/30 rounded-2xl hover:bg-white/20 transition-all duration-200"
            >
              <span className="hidden sm:inline">Skip Intro</span>
              <span className="sm:hidden">Start</span>
            </Button>
          </nav>
        </motion.header>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo Animation */}
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-3xl flex items-center justify-center shadow-2xl relative"
              >
                <Sparkles className="w-12 h-12 text-white" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-3xl opacity-20 animate-pulse" />
              </motion.div>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="mb-8 px-4">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                  Book Trades
                </span>
                <br />
                <span className="text-gray-900">
                  Like Magic
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Chat with our AI assistant to find, book, and manage trusted tradespeople. 
                From leaky taps to full renovations - we've got you covered.
              </p>
            </motion.div>

            {/* CTA Section */}
            <motion.div variants={itemVariants} className="mb-12">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button
                  onClick={() => router.push('/chat')}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-2xl shadow-2xl transform transition-all duration-200 hover:shadow-3xl group w-full sm:w-auto"
                >
                  Start Chatting Now
                  <ArrowRight className="ml-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </motion.div>
              <motion.div 
                variants={itemVariants}
                className="text-sm text-gray-500 mt-4 flex items-center justify-center space-x-2"
              >
                <span>Auto-redirecting in {countdown}s</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 sm:gap-8 mb-16 max-w-2xl mx-auto px-4"
            >
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  className="text-center"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Features Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto px-4"
            >
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  >
                    <div className={`w-12 h-12 mx-auto mb-4 ${feature.color} bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer variants={itemVariants} className="p-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              Powered by AI • Trusted by thousands • Available 24/7
            </p>
          </div>
        </motion.footer>
      </motion.div>
    </div>
  )
}