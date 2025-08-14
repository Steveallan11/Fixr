'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Mail, Phone, MapPin, Clock, MessageCircle, HelpCircle } from 'lucide-react'
import Link from 'next/link'

const CONTACT_METHODS = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Get instant help from our AI assistant",
    action: "Start Chat",
    link: "/chat",
    color: "from-blue-500 to-blue-600",
    available: "24/7"
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our customer service team",
    action: "Call: 0800 123 4567",
    link: "tel:08001234567",
    color: "from-green-500 to-green-600",
    available: "Mon-Fri 8AM-8PM"
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us a detailed message and we'll get back to you",
    action: "hello@fixr.co.uk",
    link: "mailto:hello@fixr.co.uk",
    color: "from-purple-500 to-purple-600",
    available: "Response within 4 hours"
  },
  {
    icon: HelpCircle,
    title: "Help Centre",
    description: "Browse our comprehensive FAQ and guides",
    action: "Visit Help Centre",
    link: "#",
    color: "from-orange-500 to-orange-600",
    available: "Self-service 24/7"
  }
]

const OFFICE_INFO = {
  address: "123 Innovation Street, Tech Quarter, London EC2A 4DP",
  hours: [
    "Monday - Friday: 8:00 AM - 8:00 PM",
    "Saturday: 9:00 AM - 6:00 PM", 
    "Sunday: 10:00 AM - 4:00 PM"
  ],
  emergency: "Emergency repairs: 24/7 through our app"
}

const QUICK_LINKS = [
  { name: "Book a Service", link: "/chat" },
  { name: "Emergency Repairs", link: "/chat" },
  { name: "View Services", link: "/services" },
  { name: "How It Works", link: "/how-it-works" },
  { name: "About Us", link: "/about" }
]

export default function ContactPage() {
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
                Get in Touch
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Need help with your home repairs? Have questions about our service? 
              We're here to help you every step of the way.
            </p>
          </div>
        </motion.section>

        {/* Emergency Banner */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="py-8 px-6"
        >
          <div className="max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-gradient-to-r from-red-50/80 to-orange-50/80 border border-red-200/50 rounded-2xl p-6 text-center shadow-xl">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🚨</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900">Emergency Repairs?</h2>
              </div>
              <p className="text-gray-600 mb-4">
                For urgent repairs like gas leaks, burst pipes, or electrical emergencies, 
                don't wait - get immediate help through our chat system.
              </p>
              <Link href="/chat">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl">
                    Get Emergency Help Now
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Contact Methods */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="py-16 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How Can We Help You?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CONTACT_METHODS.map((method, index) => {
                const Icon = method.icon
                return (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{method.description}</p>
                    <div className="space-y-2">
                      <Link href={method.link}>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button className={`w-full bg-gradient-to-r ${method.color} hover:opacity-90 text-white rounded-xl text-sm`}>
                            {method.action}
                          </Button>
                        </motion.div>
                      </Link>
                      <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {method.available}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.section>

        {/* Contact Info & Quick Links */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="py-16 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Office Information */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl p-8 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Visit Our Office</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Address</h4>
                    <p className="text-gray-600 leading-relaxed">{OFFICE_INFO.address}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Office Hours</h4>
                    <div className="space-y-1">
                      {OFFICE_INFO.hours.map((hour, idx) => (
                        <p key={idx} className="text-gray-600 text-sm">{hour}</p>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">{OFFICE_INFO.emergency}</p>
                  </div>
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl p-8 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Quick Links</h3>
                </div>
                
                <div className="space-y-3">
                  {QUICK_LINKS.map((link, index) => (
                    <Link key={link.name} href={link.link}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.4 + index * 0.1 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 transition-all duration-200 group cursor-pointer"
                      >
                        <span className="font-medium text-gray-700 group-hover:text-gray-900">{link.name}</span>
                        <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transform rotate-180 transition-transform group-hover:translate-x-1" />
                      </motion.div>
                    </Link>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500 text-center">
                    Can't find what you're looking for? Our AI assistant can help you with anything.
                  </p>
                  <Link href="/chat">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-3">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white rounded-xl">
                        Ask Our AI Assistant
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="py-16 px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Still Have Questions?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our team is standing by to help you with any questions about home repairs, 
              our service, or finding the right tradesperson for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chat">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white text-lg px-8 py-4 rounded-2xl shadow-2xl"
                  >
                    Chat with Us Now
                  </Button>
                </motion.div>
              </Link>
              <a href="tel:08001234567">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="backdrop-blur-xl bg-white/80 border border-white/30 text-lg px-8 py-4 rounded-2xl"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Us: 0800 123 4567
                  </Button>
                </motion.div>
              </a>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="py-8 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              © 2024 Fixr. We're here to help, every step of the way.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}