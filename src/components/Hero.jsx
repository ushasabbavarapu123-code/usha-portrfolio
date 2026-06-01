import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero({ isDark }) {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Turning data into decisions through AI and analytics'
  
  useEffect(() => {
    let currentIndex = 0
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(timer)
      }
    }, 50)
    
    return () => clearInterval(timer)
  }, [])

  // Custom SVG Avatar for The Analyst personality
  const AnalystAvatar = () => (
    <svg width="280" height="280" viewBox="0 0 280 280" className="mx-auto">
      {/* Animated background circles */}
      <motion.circle
        cx="140"
        cy="140"
        r="130"
        fill="none"
        stroke="url(#gradient1)"
        strokeWidth="2"
        opacity="0.3"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeatType: 'loop', repeat: Infinity }}
      />

      <motion.circle
        cx="140"
        cy="140"
        r="100"
        fill="none"
        stroke="url(#gradient2)"
        strokeWidth="1.5"
        opacity="0.2"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeatType: 'loop', repeat: Infinity }}
      />

      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Central hexagon - represents data */}
      <g>
        {/* Hexagon outline */}
        <polygon
          points="140,50 200,85 200,155 140,190 80,155 80,85"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="2"
          opacity="0.4" />

        {/* Inner hexagon */}
        <polygon
          points="140,75 180,100 180,150 140,175 100,150 100,100"
          fill="none"
          stroke="#2563EB"
          strokeWidth="1.5"
          opacity="0.6" />

        {/* Data points inside hexagon */}
        <motion.circle cx="140" cy="100" r="4" fill="#06B6D4" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.circle cx="160" cy="115" r="4" fill="#2563EB" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: 0.3, repeat: Infinity }} />
        <motion.circle cx="160" cy="145" r="4" fill="#06B6D4" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: 0.6, repeat: Infinity }} />
        <motion.circle cx="140" cy="160" r="4" fill="#2563EB" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: 0.9, repeat: Infinity }} />
        <motion.circle cx="120" cy="145" r="4" fill="#06B6D4" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: 1.2, repeat: Infinity }} />
        <motion.circle cx="120" cy="115" r="4" fill="#2563EB" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: 1.5, repeat: Infinity }} />
      </g>

      {/* Connection lines - represents analysis flow */}
      <motion.line x1="140" y1="100" x2="160" y2="115" stroke="#06B6D4" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, repeat: Infinity }} />
      <motion.line x1="160" y1="115" x2="160" y2="145" stroke="#2563EB" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, delay: 0.5, repeat: Infinity }} />
      <motion.line x1="160" y1="145" x2="140" y2="160" stroke="#06B6D4" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, delay: 1, repeat: Infinity }} />
      <motion.line x1="140" y1="160" x2="120" y2="145" stroke="#2563EB" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, delay: 1.5, repeat: Infinity }} />
      <motion.line x1="120" y1="145" x2="120" y2="115" stroke="#06B6D4" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, delay: 2, repeat: Infinity }} />
      <motion.line x1="120" y1="115" x2="140" y2="100" stroke="#2563EB" strokeWidth="1" opacity="0.5" animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3, delay: 2.5, repeat: Infinity }} />

      {/* Center dot */}
      <circle cx="140" cy="130" r="6" fill="#06B6D4" opacity="0.8" />
    </svg>
  )

  // Custom scroll indicator
  const ScrollIndicator = () => (
    <svg width="24" height="40" viewBox="0 0 24 40" className="mx-auto">
      <rect x="8" y="2" width="8" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="25" r="2" fill="currentColor">
        <animate attributeName="cy" from="25" to="30" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  )

  return (
    <motion.section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Ambient background animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)',
            filter: 'blur(80px)'
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
            filter: 'blur(80px)'
          }}
          animate={{
            x: [0, -50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-lg text-center">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <AnalystAvatar />
        </motion.div>

        <motion.h1
          className="text-6xl sm:text-7xl lg:text-8xl font-bold mt-8 tracking-tighter"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="block">USHA</span>
          <span className="block bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
            SABBAVARAPU
          </span>
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-slate-400 mt-6 h-8 min-h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {displayText}
          {displayText.length < fullText.length && <span className="animate-pulse">_</span>}
        </motion.p>

        <motion.div
          className="mt-12 flex gap-6 justify-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.a
            href="#contact"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg font-semibold hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Connect
          </motion.a>
          <motion.a
            href="#projects"
            className={`px-8 py-3 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500 hover:text-slate-900 transition-all ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See My Work
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ScrollIndicator />
      </motion.div>
    </motion.section>
  )
}
