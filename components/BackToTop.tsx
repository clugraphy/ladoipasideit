"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { IconArrowUp } from "@tabler/icons-react"

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"
    window.scrollTo({ top: 0, behavior })
  }

  if (!mounted) return null

  // Portal bypasses .site-canvas CSS masks (Magazin style) and the wrapper div 
  // prevents body > button stretching (Magazin/Editor styles). It sits above the chat button.
  return createPortal(
    <div className="fixed bottom-[84px] right-[26px] z-40">
      {visible && (
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <IconArrowUp size={20} />
        </Button>
      )}
    </div>,
    document.body
  )
}
