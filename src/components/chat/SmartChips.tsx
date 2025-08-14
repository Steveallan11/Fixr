'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { SmartChip } from '@/lib/types/chat'
import { cn } from '@/lib/utils'

interface SmartChipsProps {
  chips: SmartChip[]
  onSelect: (chip: SmartChip) => void
  className?: string
}

export function SmartChips({ chips, onSelect, className }: SmartChipsProps) {
  if (chips.length === 0) return null

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        duration: 0.2
      }
    }
  }

  const chipVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn('flex flex-wrap gap-3 mt-4', className)}
    >
      {chips.map((chip, index) => (
        <motion.div 
          key={chip.id} 
          variants={chipVariants}
          transition={{ duration: 0.2, ease: 'easeOut', delay: index * 0.03 }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSelect(chip)}
            className={cn(
              'h-11 px-5 rounded-2xl backdrop-blur-xl bg-white/80 border border-white/20 border-2',
              'border-white/40 hover:border-blue-200',
              'bg-white/80 hover:bg-white/95',
              'backdrop-blur-xl shadow-lg hover:shadow-xl',
              'transition-all duration-300 text-sm font-medium',
              'text-gray-700 hover:text-blue-700',
              'focus-ring group relative overflow-hidden'
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            <div className="relative flex items-center">
              {chip.icon && (
                <span className="mr-2 text-base transition-transform duration-200 group-hover:scale-110">
                  {chip.icon}
                </span>
              )}
              {chip.label}
            </div>
          </Button>
        </motion.div>
      ))}
    </motion.div>
  )
}