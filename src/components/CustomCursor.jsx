import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor({ mousePos, isDark }) {
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.classList.contains('cursor-pointer')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    document.addEventListener('mouseover', handleMouseOver)
    return () => document.removeEventListener('mouseover', handleMouseOver)
  }, [])

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className={`fixed w-2 h-2 rounded-full pointer-events-none z-50 ${isDark ? 'bg-cyan-400' : 'bg-blue-600'}`}
        animate={{
          x: mousePos.x - 4,
          y: mousePos.y - 4,
          scale: isHovering ? 0 : 1
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      {/* Outer ring */}
      <motion.div
        className={`fixed w-8 h-8 border-2 rounded-full pointer-events-none z-50 ${
          isDark ? 'border-cyan-400/60' : 'border-blue-500/60'
        }`}
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 1.5 : 1
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />

      {/* Hover state - enlarged ring */}
      {isHovering && (
        <motion.div
          className={`fixed w-12 h-12 border-1.5 rounded-full pointer-events-none z-50 ${
            isDark ? 'border-cyan-400/30' : 'border-blue-500/30'
          }`}
          animate={{
            x: mousePos.x - 24,
            y: mousePos.y - 24
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        />
      )}
    </>
  )
}
