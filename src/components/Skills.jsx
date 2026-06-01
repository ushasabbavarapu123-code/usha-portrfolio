import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Skills({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [hoveredSkill, setHoveredSkill] = useState(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const skills = {
    languages: [
      { name: 'SQL', level: 5, projects: 'Data Analytics, Database Design' },
      { name: 'Python', level: 4, projects: 'NLP, Machine Learning' },
      { name: 'Excel', level: 5, projects: 'Data Analysis, Pivot Tables' }
    ],
    tools: [
      { name: 'Power BI', level: 4, projects: 'Dashboard Creation, Analytics' },
      { name: 'HTML/CSS', level: 3, projects: 'Web Design' },
      { name: 'Bootstrap', level: 3, projects: 'Responsive Design' }
    ],
    frameworks: [
      { name: 'Pandas', level: 4, projects: 'Data Manipulation' },
      { name: 'Scikit-learn', level: 3, projects: 'Machine Learning Models' },
      { name: 'NumPy', level: 4, projects: 'Numerical Computing' }
    ],
    softSkills: [
      { name: 'Data Visualization', level: 4, projects: 'Communicating Insights' },
      { name: 'Communication', level: 5, projects: 'Presentation & Documentation' },
      { name: 'Problem Solving', level: 4, projects: 'Complex Analysis' }
    ]
  }

  // Hexagonal skill chart SVG
  const SkillRadar = ({ skills, inView }) => {
    const centerX = 250
    const centerY = 250
    const maxRadius = 150
    const levels = 5

    // Calculate angle for each skill
    const angleSlice = (Math.PI * 2) / skills.length

    const getCoordinates = (index, level) => {
      const angle = angleSlice * index - Math.PI / 2
      const radius = (level / levels) * maxRadius
      const x = centerX + radius * Math.cos(angle)
      const y = centerY + radius * Math.sin(angle)
      return { x, y }
    }

    const getFullCoordinates = (index) => {
      return getCoordinates(index, levels)
    }

    const skillCoordinates = skills.map((_, i) => getFullCoordinates(i)).map(p => `${p.x},${p.y}`).join(' ')

    return (
      <svg width="500" height="500" viewBox="0 0 500 500" className="w-full max-w-lg mx-auto">
        <defs>
          <radialGradient id="skillGradient">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grid circles */}
        {Array.from({ length: levels }).map((_, i) => (
          <circle
            key={`grid-${i}`}
            cx={centerX}
            cy={centerY}
            r={((i + 1) / levels) * maxRadius}
            fill="none"
            stroke={isDark ? '#475569' : '#CBD5E0'}
            strokeWidth="1"
            opacity="0.3"
          />
        ))}

        {/* Axis lines */}
        {skills.map((_, i) => {
          const coords = getFullCoordinates(i)
          return (
            <line
              key={`axis-${i}`}
              x1={centerX}
              y1={centerY}
              x2={coords.x}
              y2={coords.y}
              stroke={isDark ? '#475569' : '#CBD5E0'}
              strokeWidth="1"
              opacity="0.2"
            />
          )
        })}

        {/* Animated skill polygon */}
        <motion.polygon
          points={skillCoordinates}
          fill="url(#skillGradient)"
          stroke="#06B6D4"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 0.6, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />

        {/* Skill nodes */}
        {skills.map((skill, i) => {
          const coords = getCoordinates(i, skill.level)
          const fullCoords = getFullCoordinates(i)

          return (
            <motion.g key={i}>
              {/* Connection from center to skill */}
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={coords.x}
                y2={coords.y}
                stroke="#2563EB"
                strokeWidth="2"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              />

              {/* Skill circle */}
              <motion.circle
                cx={coords.x}
                cy={coords.y}
                r="12"
                fill={isDark ? '#0F1419' : '#FFFFFF'}
                stroke="#06B6D4"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                onMouseEnter={() => setHoveredSkill(i)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="cursor-pointer"
              />

              {/* Skill label */}
              <motion.text
                x={fullCoords.x}
                y={fullCoords.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="12"
                fontWeight="600"
                fill={hoveredSkill === i ? '#06B6D4' : '#E2E8F0'}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: i * 0.1 + 0.4, duration: 0.4 }}
                className="pointer-events-none"
              >
                {skill.name}
              </motion.text>

              {/* Level dots */}
              {Array.from({ length: skill.level }).map((_, j) => (
                <motion.circle
                  key={`level-${i}-${j}`}
                  cx={coords.x - 20 + j * 8}
                  cy={coords.y + 25}
                  r="2"
                  fill="#2563EB"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: i * 0.1 + 0.5 + j * 0.05, duration: 0.3 }}
                />
              ))}
            </motion.g>
          )
        })}

        {/* Center label */}
        <text
          x={centerX}
          y={centerY - 10}
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#06B6D4"
          className="pointer-events-none"
        >
          MY
        </text>
        <text
          x={centerX}
          y={centerY + 10}
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#2563EB"
          className="pointer-events-none"
        >
          ARSENAL
        </text>
      </svg>
    )
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  return (
    <motion.section
      ref={ref}
      className={`section-padding ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container-lg">
        {/* Section title */}
        <motion.div className="mb-16" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
              My Arsenal
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </motion.div>

        {/* Skill radar chart */}
        <motion.div className="mb-16" variants={fadeInUp}>
          {mounted && (
            <SkillRadar
              skills={
                Object.values(skills)
                  .flat()
                  .sort(() => 0.5 - Math.random())
                  .slice(0, 8)
              }
              inView={inView}
            />
          )}
        </motion.div>

        {/* Skills by category */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([category, skillList]) => (
            <motion.div
              key={category}
              className={`p-6 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'}`}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-lg font-bold mb-4 capitalize text-cyan-400">
                {category.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <div className="space-y-3">
                {skillList.map((skill, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-sm font-medium">{skill.name}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <motion.div
                          key={j}
                          className={`w-1.5 h-1.5 rounded-full ${
                            j < skill.level
                              ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                              : `${isDark ? 'bg-slate-700' : 'bg-slate-300'}`
                          }`}
                          initial={{ scale: 0 }}
                          animate={inView ? { scale: 1 } : { scale: 0 }}
                          transition={{ delay: i * 0.1 + j * 0.05 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
