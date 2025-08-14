'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle2, Clock, Shield, Star } from 'lucide-react'
import Link from 'next/link'

const SERVICES = [
  {
    category: "Plumbing",
    icon: "🔧",
    description: "From leaky taps to full bathroom installations",
    services: ["Leak repairs", "Tap installation", "Toilet repairs", "Boiler servicing", "Pipe replacements"],
    pricing: "From £80",
    urgency: "Same-day emergency available"
  },
  {
    category: "Electrical",
    icon: "⚡",
    description: "Safe, certified electrical work by qualified electricians",
    services: ["Socket installation", "Lighting repairs", "Rewiring", "Fuse box upgrades", "Safety inspections"],
    pricing: "From £120",
    urgency: "Emergency callouts 24/7"
  },
  {
    category: "Roofing",
    icon: "🏠",
    description: "Keep your home dry with professional roof services",
    services: ["Leak repairs", "Tile replacement", "Gutter cleaning", "Roof inspections", "Emergency tarping"],
    pricing: "From £200",
    urgency: "Emergency repairs same-day"
  },
  {
    category: "Heating & Gas",
    icon: "🔥",
    description: "Stay warm with certified gas-safe engineers",
    services: ["Boiler repairs", "Radiator installation", "Gas leak detection", "Heating system upgrades", "Annual servicing"],
    pricing: "From £150",
    urgency: "Gas emergencies immediate"
  },
  {
    category: "Handyman",
    icon: "🛠️",
    description: "General repairs and home improvements",
    services: ["Door repairs", "Shelving installation", "Painting", "Minor repairs", "Furniture assembly"],
    pricing: "From £60",
    urgency: "Flexible scheduling"
  },
  {
    category: "Locksmith",
    icon: "🔐",
    description: "Security and lock services when you need them",
    services: ["Lock replacements", "Emergency lockouts", "Security upgrades", "Key cutting", "UPVC repairs"],
    pricing: "From £90",
    urgency: "24/7 emergency service"
  }
]

const FEATURES = [
  {
    icon: Shield,
    title: "Fully Insured",
    description: "All our tradespeople carry full public liability insurance"
  },
  {
    icon: Star,
    title: "Verified Reviews",
    description: "Real reviews from real customers, verified by us"
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Get quotes within minutes, not days"
  },
  {
    icon: CheckCircle2,
    title: "Quality Guarantee",
    description: "Work guaranteed with our satisfaction promise"
  }
]

export default function ServicesPage() {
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
                Our Services
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Professional tradespeople for every home repair and improvement need. 
              Vetted, insured, and ready to help.
            </p>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="py-16 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Fixr?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.section>

        {/* Services Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="py-16 px-6"
        >
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Available Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-4xl">{service.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{service.category}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Common Services:</h4>
                      <ul className="space-y-1">
                        {service.services.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Starting price:</span>
                        <span className="font-bold text-green-600">{service.pricing}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-600">{service.urgency}</span>
                      </div>
                    </div>

                    <Link href="/chat">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white rounded-xl">
                          Book {service.category}
                        </Button>
                      </motion.div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Emergency Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-gradient-to-r from-red-50/80 to-orange-50/80 border border-red-200/50 rounded-3xl p-8 text-center shadow-2xl">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🚨</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency Repairs</h2>
              <p className="text-lg text-gray-600 mb-6">
                Burst pipes? Power outage? Gas leak? We have tradespeople available 24/7 for genuine emergencies.
              </p>
              <Link href="/chat">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-red-500 hover:bg-red-600 text-white text-lg px-8 py-4 rounded-2xl shadow-2xl"
                  >
                    Get Emergency Help Now
                  </Button>
                </motion.div>
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                Emergency callout fees apply • Response within 1 hour
              </p>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Tell us what you need, and we'll connect you with the right tradesperson in minutes.
            </p>
            <Link href="/chat">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white text-lg px-8 py-4 rounded-2xl shadow-2xl"
                >
                  Start Your Project
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="py-8 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              © 2024 Fixr. Professional trade services you can trust.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}