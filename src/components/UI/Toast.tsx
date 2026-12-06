import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

interface ToastProps {
  message: string | null
  onClose?: () => void
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10050,
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            padding: '0.65rem 1.05rem',
            borderRadius: '999px',
            background: '#1d1d1f',
            color: '#ffffff',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            fontSize: '0.85rem',
            fontWeight: 500,
            width: 'max-content',
            maxWidth: 'calc(100vw - 2rem)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            pointerEvents: 'none',
          }}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ type: 'spring', damping: 24, stiffness: 350 }}
          role="status"
          aria-live="polite"
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '1.1rem',
              height: '1.1rem',
              borderRadius: '999px',
              background: '#34c759',
              color: '#ffffff',
              flexShrink: 0,
            }}
          >
            <Check size={11} strokeWidth={3} />
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
