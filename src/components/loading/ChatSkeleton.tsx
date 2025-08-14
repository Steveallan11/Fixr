'use client'

import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'

export function ChatSkeleton() {
  return (
    <div className="space-y-6 p-6">
      {/* Assistant message skeleton */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex gap-4 max-w-[85%]"
      >
        <Skeleton className="h-10 w-10 rounded-2xl" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </motion.div>

      {/* User message skeleton */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex gap-4 max-w-[75%] ml-auto justify-end"
      >
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-2/3 ml-auto" />
        </div>
        <Skeleton className="h-10 w-10 rounded-2xl" />
      </motion.div>

      {/* Smart chips skeleton */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-2 pl-14"
      >
        <Skeleton className="h-8 w-20 rounded-xl" />
        <Skeleton className="h-8 w-24 rounded-xl" />
        <Skeleton className="h-8 w-16 rounded-xl" />
      </motion.div>
    </div>
  )
}