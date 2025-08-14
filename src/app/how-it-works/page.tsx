'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, MessageSquare, Search, Calendar, CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const STEPS = [
  {
    step: 1,
    icon: MessageSquare,
    title: "Chat with AI",
    description: "Tell our AI assistant about your home repair or improvement needs. Be as detailed or brief as you like.",
    details: "Our intelligent system understands natural language and can help diagnose issues, suggest solutions, and determine what type of tradesperson you need.",
    color: "from-blue-500 to-blue-600"
  },
  {
    step: 2,
    icon: Search,
    title: "Get Matched",
    description: "We instantly match you with verified tradespeople in your area who specialize in your specific type of work.",
    details: "Every tradesperson is vetted, insured, and rated by real customers. We only work with professionals who meet our strict quality standards.",
    color: "from-purple-500 to-purple-600"
  },
  {
    step: 3,
    icon: Calendar,
    title: "Schedule & Quote",
    description: "Review profiles, get instant quotes, and book appointments that fit your schedule - all through our platform.",
    details: "Transparent pricing upfront, with no hidden fees. Emergency services available 24/7 for urgent repairs.",
    color: "from-green-500 to-green-600"
  },
  {
    step: 4,
    icon: CheckCircle2,
    title: "Get It Fixed",
    description: "Your chosen tradesperson arrives on time, completes the work professionally, and you pay securely through the app.",
    details: "All work is guaranteed, and you can rate your experience to help other homeowners make informed decisions.",
    color: "from-orange-500 to-orange-600"
  }
]

const BENEFITS = [
  "No more endless phone calls to find available tradespeople",
  "Instant price estimates based on your specific requirements",
  "Only work with vetted, insured professionals",
  "Transparent reviews from real customers",
  "Secure payments with work guarantees",
  "Emergency callouts available 24/7"
]

const FAQ = [
  {
    q: "How quickly can I get help?",
    a: "For standard jobs, you can typically book within 24-48 hours. Emergency services are available within 1-4 hours depending on your location and the type of emergency."
  },
  {
    q: "Are all tradespeople verified?",
    a: "Yes, every tradesperson goes through our vetting process including background checks, insurance verification, and skills assessment. We also monitor ongoing customer feedback."
  },
  {
    q: "What if I'm not happy with the work?",
    a: "All work comes with our satisfaction guarantee. If there's an issue, we'll work with the tradesperson to make it right, or help you find someone else to complete the job."
  },
  {
    q: "How does pricing work?",
    a: "You'll get transparent quotes upfront based on your specific needs. There are no hidden fees, and you can compare multiple quotes before deciding. Emergency callouts have additional fees clearly stated."
  }
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 rounded-full bg-blue-100 opacity-30 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full bg-green-100 opacity-30 blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="p-6"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">F</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Fixr
                </span>
              </motion.div>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="backdrop-blur-xl bg-white/80 border border-white/30">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.header>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                How It Works
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Getting home repairs has never been easier. Here's how Fixr connects you 
              with trusted tradespeople in just a few simple steps.
            </p>
          </div>
        </motion.section>

        {/* Steps Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="py-16 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="space-y-16">
              {STEPS.map((step, index) => {
                const Icon = step.icon
                const isEven = index % 2 === 0
                
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.2 }}
                    className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}
                  >
                    <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl p-8 shadow-2xl"
                      >
                        <div className="flex items-center gap-4 mb-6">
                          <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className={`w-8 h-8 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                            {step.step}
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">{step.description}</p>
                        <p className="text-gray-500 text-sm leading-relaxed">{step.details}</p>
                      </motion.div>
                    </div>
                    
                    <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                      <div className="relative">
                        <div className={`w-full h-64 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center shadow-2xl`}>
                          <Icon className="w-24 h-24 text-white opacity-20" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-white font-bold text-4xl">{step.step}</div>
                          </div>
                        </div>
                        
                        {index < STEPS.length - 1 && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 1 + index * 0.2 }}
                            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
                          >
                            <div className="w-8 h-8 bg-white border-4 border-gray-200 rounded-full flex items-center justify-center shadow-lg">
                              <ArrowRight className="w-4 h-4 text-gray-400 transform rotate-90" />
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.section>

        {/* Benefits Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="py-16 px-6 bg-gradient-to-r from-blue-50/50 to-green-50/50"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Fixr?</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {BENEFITS.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {FAQ.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 + index * 0.1 }}
                  className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-6 shadow-xl"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Try It Yourself?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of homeowners who've discovered the easiest way to handle home repairs.
            </p>
            <Link href="/chat">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white text-lg px-8 py-4 rounded-2xl shadow-2xl"
                >
                  Start Your Project Now
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="py-8 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              © 2024 Fixr. Making home repairs simple, step by step.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}