'use client'

import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'

interface MessageSkeletonProps {
  isUser?: boolean
}

export function MessageSkeleton({ isUser = false }: MessageSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : ''}`}
    >
      {!isUser && <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl sm:rounded-2xl flex-shrink-0" />}
      
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%]`}>
        <div className={`backdrop-blur-xl border shadow-lg rounded-2xl p-3 sm:p-4 space-y-2 ${
          isUser 
            ? 'bg-gradient-to-r from-blue-500/10 to-green-500/10 border-white/30 rounded-br-md' 
            : 'bg-white/80 border-white/20'
        }`}>
          <Skeleton className={`h-4 ${isUser ? 'w-32' : 'w-48'}`} />
          <Skeleton className={`h-4 ${isUser ? 'w-24' : 'w-36'}`} />
        </div>
      </div>
      
      {isUser && <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl sm:rounded-2xl flex-shrink-0" />}
    </motion.div>
  )
}