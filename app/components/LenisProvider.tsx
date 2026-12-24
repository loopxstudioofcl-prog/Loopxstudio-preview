'use client'

import { ReactLenis, useLenis } from "lenis/react"
import { useEffect } from "react"

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <LenisInner>{children}</LenisInner>
    </ReactLenis>
  )
}

function LenisInner({ children }: { children: React.ReactNode }) {
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) {
      ;(window as any).__lenis = lenis
    }
  }, [lenis])

  return <>{children}</>
}