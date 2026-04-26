'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { Property } from '@/lib/content'

interface UIState {
  openProperty: Property | null
  setOpenProperty: (p: Property | null) => void
  waitlistOpen: boolean
  openWaitlist: (propertyName?: string) => void
  closeWaitlist: () => void
  waitlistPropertyName: string | null
  mobileMenuOpen: boolean
  setMobileMenuOpen: (b: boolean) => void
  toast: string | null
  showToast: (msg: string) => void
}

const UICtx = createContext<UIState>({
  openProperty: null,
  setOpenProperty: () => {},
  waitlistOpen: false,
  openWaitlist: () => {},
  closeWaitlist: () => {},
  waitlistPropertyName: null,
  mobileMenuOpen: false,
  setMobileMenuOpen: () => {},
  toast: null,
  showToast: () => {},
})

export function UIProvider({ children }: { children: ReactNode }) {
  const [openProperty, setOpenProperty] = useState<Property | null>(null)
  const [waitlistOpen, setWaitlistOpen] = useState(false)
  const [waitlistPropertyName, setWaitlistPropertyName] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const openWaitlist = useCallback((name?: string) => {
    setWaitlistPropertyName(name ?? null)
    setWaitlistOpen(true)
    setOpenProperty(null)
  }, [])

  const closeWaitlist = useCallback(() => {
    setWaitlistOpen(false)
    setWaitlistPropertyName(null)
  }, [])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 4000)
  }, [])

  return (
    <UICtx.Provider
      value={{
        openProperty,
        setOpenProperty,
        waitlistOpen,
        openWaitlist,
        closeWaitlist,
        waitlistPropertyName,
        mobileMenuOpen,
        setMobileMenuOpen,
        toast,
        showToast,
      }}
    >
      {children}
    </UICtx.Provider>
  )
}

export const useUI = () => useContext(UICtx)
