'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useUI } from './UIProvider'

export default function Toast() {
  const { toast } = useUI()

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="toast-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <span className="toast-dot" />
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
