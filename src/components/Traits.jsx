import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Traits({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const traits = [
    {
      title: 'Discipline',
      description: 'Consistent daily practice and structured learning approach',
      icon: '⚡',
      color: { from: '#3B82F6', to: '#06B6D4' }
    },
    {
      title: 'Curiosity',
      description: 'Always exploring new technologies and understanding how things work',
      icon: '🔍',
      color: { from: '#06B6D4', to: '#8B5CF6' }
    },
    {
      title: 'Adaptability',
      description: 'Quick learner who thrives when tackling diverse challenges',
      icon: '🌊',
      color: { from: '#8B5CF6', to: '#EC4899' }
    }
  ]

  const TraitSVG = ({ icon, color }) => (
    <svg width="120" height="120" viewBox="0 0 120 120" className="w-full">
      <defs>
        <linearGradient id={`trait-${icon}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color.from} />
          <stop offset="100%" stopColor={color.to} />
        </linearGradient>
      </defs>

      {/* Outer circle */}
      <motion.circle
        cx="60"
        cy="60"
        r="55"
        fill="none"
        stroke={`url(#trait-${icon})`}
        strokeWidth="2"
        opacity="0.3"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      {/* Inner circle */}
      <circle
        cx="60"
        cy="60"
        r="45"
        fill={`url(#trait-${icon})`}
        opacity="0.1"
      />

      {/* Icon */}
      <text
        x="60"
        y="65"
        fontSize="40"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {icon}
      </text>
    </svg>
  )

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  return (
    <motion.section
      ref={ref}
      className={`section-padding ${isDark ? 'bg-slate-800/50' : 'bg-slate-100'}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container-lg">
        {/* Section title */}
        <motion.div className="mb-16" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
              What Drives Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
        </motion.div>

        {/* Traits grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {traits.map((trait, idx) => (
            <motion.div
              key={idx}
              className={`p-8 rounded-lg border border-slate-700 text-center ${isDark ? 'bg-slate-900' : 'bg-white'} hover:border-cyan-500 transition-colors`}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="mb-6"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <TraitSVG icon={trait.icon} color={trait.color} />
              </motion.div>

              <h3 className="text-2xl font-bold mb-2 text-cyan-400">{trait.title}</h3>
              <p className="text-slate-400">{trait.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
