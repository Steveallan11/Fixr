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
      className={cn('flex flex-wrap gap-2 mt-3', className)}
    >
      {chips.map((chip) => (
        <motion.div 
          key={chip.id} 
          variants={chipVariants}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSelect(chip)}
            className={cn(
              'h-9 rounded-full bg-white/70 backdrop-blur-sm',
              'border-white/40 hover:bg-white/90 hover:border-white/60',
              'transition-all duration-200 text-sm font-medium',
              'shadow-soft hover:shadow-sm focus-ring'
            )}
          >
            {chip.icon && <span className="mr-1.5">{chip.icon}</span>}
            {chip.label}
          </Button>
        </motion.div>
      ))}
    </motion.div>
  )
}