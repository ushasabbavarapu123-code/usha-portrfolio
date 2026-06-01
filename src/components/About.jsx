import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function About({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Timeline SVG with journey milestones
  const TimelineGraphic = ({ inView }) => (
    <svg width="100%" height="400" viewBox="0 0 600 400" className="w-full">
      <defs>
        <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Central timeline line */}
      <motion.line
        x1="50"
        y1="50"
        x2="550"
        y2="350"
        stroke="url(#timelineGradient)"
        strokeWidth="3"
        opacity="0.3"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      {/* Timeline events */}
      {[
        { x: 80, y: 100, year: '2023', label: 'Started coding', icon: '💻' },
        { x: 200, y: 150, year: '2023-24', label: 'Learned Python, SQL', icon: '📚' },
        { x: 320, y: 200, year: '2024', label: 'NLP Project Launch', icon: '🧠' },
        { x: 440, y: 250, label: 'Deloitte Internship', icon: '📊' },
        { x: 530, y: 320, label: 'AI Journey Continues', icon: '🚀' }
      ].map((event, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
        >
          {/* Circle */}
          <circle
            cx={event.x}
            cy={event.y}
            r="20"
            fill={isDark ? '#0F1419' : '#FFFFFF'}
            stroke="url(#timelineGradient)"
            strokeWidth="3"
          />
          {/* Inner pulse */}
          <motion.circle
            cx={event.x}
            cy={event.y}
            r="8"
            fill="url(#timelineGradient)"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
          {/* Icon */}
          <text
            x={event.x}
            y={event.y + 6}
            textAnchor="middle"
            fontSize="20"
            dominantBaseline="middle"
          >
            {event.icon}
          </text>
        </motion.g>
      ))}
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
        delayChildren: 0.2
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
        <motion.div className="mb-12" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
              My Origin
            </span>
          </h2>
          <div className={`w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full`} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main story */}
          <motion.div className="lg:col-span-2" variants={fadeInUp}>
            <p className="text-lg leading-relaxed mb-6 text-slate-300">
              I chose the field of AI and data analytics because I genuinely enjoy solving real-world problems using technology and insights from data. While exploring how intelligent systems work, I became deeply interested in machine learning, natural language processing, and business analytics.
            </p>
            <p className="text-lg leading-relaxed mb-6 text-slate-300">
              My journey began in 2023 when I decided to build practical projects and master tools like Python, SQL, Excel, and Power BI. Each project taught me something new about transforming raw data into meaningful solutions that can create real impact.
            </p>
            <p className="text-lg leading-relaxed text-slate-300">
              <span className="font-semibold text-cyan-400">My superpower:</span> Breaking complex problems into simple, practical, and data-driven solutions. I believe success is not built in one breakthrough moment — it is built through discipline, curiosity, and continuous learning.
            </p>
          </motion.div>

          {/* Quick facts sidebar */}
          <motion.div
            className={`space-y-4 p-6 rounded-lg ${isDark ? 'bg-slate-700/50' : 'bg-white'} backdrop-blur`}
            variants={fadeInUp}
          >
            <div className="border-l-4 border-cyan-500 pl-4">
              <p className="text-sm text-slate-400">Year I started coding</p>
              <p className="text-2xl font-bold">2023</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm text-slate-400">Languages I think in</p>
              <p className="text-lg font-semibold">Python, SQL, Excel</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-4">
              <p className="text-sm text-slate-400">Currently learning</p>
              <p className="text-lg font-semibold">Data Analytics, SQL</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm text-slate-400">Based in</p>
              <p className="text-lg font-semibold">Hyderabad, India</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-4">
              <p className="text-sm text-slate-400">Hobbies outside code</p>
              <p className="text-lg font-semibold">Reading tech articles</p>
            </div>
          </motion.div>
        </div>

        {/* Timeline graphic */}
        <motion.div className="mt-16" variants={fadeInUp}>
          <h3 className="text-2xl font-bold mb-8 text-center">My Learning Journey</h3>
          {mounted && <TimelineGraphic inView={inView} />}
        </motion.div>

        {/* Life philosophy */}
        <motion.div
          className={`mt-16 p-8 rounded-lg border-l-4 border-cyan-500 ${isDark ? 'bg-slate-700/30' : 'bg-blue-50'}`}
          variants={fadeInUp}
        >
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">My Philosophy</h3>
          <p className="text-lg leading-relaxed">
            <span className="font-semibold">"Small consistent improvements create extraordinary results over time."</span> I believe that success is not built in one breakthrough moment — it is built through discipline, curiosity, and continuous learning. Every project, every mistake, and every late-night debugging session adds up. My approach is simple: stay focused, keep improving, and let consistency compound into mastery.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
