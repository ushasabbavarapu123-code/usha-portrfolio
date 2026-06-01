import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Award, Check } from 'lucide-react'

export default function Certifications({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const certifications = [
    {
      title: 'AI & Machine Learning Certification',
      issuer: 'Internshala',
      date: '2024',
      icon: '🤖'
    },
    {
      title: 'Data Analytics using DALC Certification',
      issuer: 'Academic Institution',
      date: '2024',
      icon: '📊'
    },
    {
      title: 'NLP Project Completion Certificate',
      issuer: 'Personal Project',
      date: '2024',
      icon: '📝'
    },
    {
      title: 'SQL & Database Management Workshop',
      issuer: 'Tech Community',
      date: '2023-24',
      icon: '🗄️'
    },
    {
      title: 'Python for Data Science Certification',
      issuer: 'Online Learning Platform',
      date: '2023',
      icon: '🐍'
    },
    {
      title: 'Academic Mini Project Achievement',
      issuer: 'College Award',
      date: '2024',
      icon: '🏆'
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
        staggerChildren: 0.1,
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
              Certifications & Awards
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
        </motion.div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              className={`p-6 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-900' : 'bg-white'} hover:border-cyan-500 transition-colors group`}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              {/* Certificate icon with animation */}
              <motion.div
                className="text-4xl mb-4 inline-block p-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-colors"
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {cert.icon}
              </motion.div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                {cert.title}
              </h3>

              <motion.div
                className="space-y-1 text-sm text-slate-400"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: idx * 0.1 + 0.1 }}
              >
                <p className="text-cyan-400 font-semibold">{cert.issuer}</p>
                <p>{cert.date}</p>
              </motion.div>

              {/* Check mark */}
              <motion.div
                className="mt-4 inline-flex items-center gap-2 text-cyan-400 text-sm"
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: idx * 0.1 + 0.2 }}
              >
                <Check size={16} />
                <span>Earned</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
