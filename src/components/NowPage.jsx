import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Zap, Book, Rocket } from 'lucide-react'

export default function NowPage({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [time, setTime] = useState(new Date().toLocaleString())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const nowItems = [
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'Currently Building',
      value: 'AI-Powered Portfolio & Productivity Projects'
    },
    {
      icon: <Book className="w-6 h-6" />,
      label: 'Currently Reading',
      value: 'Generative AI and Large Language Models Course'
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      label: 'Currently Dreaming About',
      value: 'Becoming a Full Stack AI Engineer'
    }
  ]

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
      className={`section-padding ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container-lg max-w-3xl mx-auto">
        {/* Section title */}
        <motion.div className="mb-12" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
              What's Next
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </motion.div>

        {/* Now items */}
        <div className="space-y-6 mb-12">
          {nowItems.map((item, idx) => (
            <motion.div
              key={idx}
              className={`p-6 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} hover:border-cyan-500 transition-colors flex gap-4`}
              variants={fadeInUp}
              whileHover={{ x: 8 }}
            >
              <motion.div
                className="text-cyan-400 flex-shrink-0"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
              >
                {item.icon}
              </motion.div>
              <div>
                <p className="text-sm text-slate-400 mb-1">{item.label}</p>
                <p className="text-lg font-semibold text-slate-200">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Last updated */}
        <motion.div
          className={`p-4 rounded-lg border border-slate-700 text-center ${isDark ? 'bg-slate-800/30' : 'bg-slate-100'}`}
          variants={fadeInUp}
        >
          <p className="text-sm text-slate-400">Last updated:</p>
          <motion.p
            className="text-lg font-mono font-semibold text-cyan-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={time}
          >
            {time}
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  )
}
