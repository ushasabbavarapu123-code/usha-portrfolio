import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { CheckCircle2 } from 'lucide-react'

export default function Experience({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const experiences = [
    {
      year: 'Jun 2024',
      title: 'Data Analytics Virtual Internship',
      company: 'Deloitte',
      description: 'Worked on real-world data analytics projects using Excel, Power BI, and SQL',
      skills: ['Data Analysis', 'Power BI', 'SQL']
    },
    {
      year: 'May 2024',
      title: 'AI & Machine Learning Training',
      company: 'Internshala',
      description: 'Comprehensive training on ML algorithms, NLP, and practical implementation',
      skills: ['Machine Learning', 'NLP', 'Python']
    },
    {
      year: 'Mar 2024',
      title: 'Financial Sentiment Analysis Project',
      company: 'Personal Project',
      description: 'Built NLP-based system for analyzing market sentiment from financial news',
      skills: ['Python', 'NLP', 'Scikit-learn', 'Data Visualization']
    },
    {
      year: 'Jan 2024',
      title: 'Retail Inventory Management using DALC',
      company: 'Academic Project',
      description: 'Developed inventory management system using Data Architecture patterns',
      skills: ['SQL', 'Database Design', 'Python']
    },
    {
      year: '2023',
      title: 'Self-Learning: RAG & LLM Concepts',
      company: 'Personal Development',
      description: 'Deep dive into Retrieval-Augmented Generation and Large Language Models',
      skills: ['LLMs', 'RAG Pipeline', 'Research']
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
              Experience & Learning
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="relative pb-12 last:pb-0"
              variants={fadeInUp}
            >
              {/* Connector line */}
              {idx !== experiences.length - 1 && (
                <motion.div
                  className={`absolute left-6 top-16 w-0.5 h-12 ${isDark ? 'bg-gradient-to-b from-cyan-500 to-transparent' : 'bg-gradient-to-b from-blue-500 to-transparent'}`}
                  initial={{ scaleY: 0 }}
                  animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ delay: idx * 0.1 + 0.2, duration: 0.5 }}
                />
              )}

              {/* Timeline marker */}
              <motion.div
                className="absolute left-0 top-0 w-14 h-14 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
              >
                <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500`} style={{ opacity: 0.2 }} />
                <CheckCircle2 size={28} className="text-cyan-400" />
              </motion.div>

              {/* Content */}
              <motion.div
                className={`ml-20 p-6 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} hover:border-cyan-500 transition-colors`}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: idx * 0.1 + 0.1, duration: 0.5 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-cyan-400">{exp.title}</h3>
                    <p className="text-sm text-slate-400">{exp.company}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-400 whitespace-nowrap">{exp.year}</span>
                </div>

                <p className="text-slate-300 mb-4">{exp.description}</p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-slate-700/50 text-cyan-300"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ delay: idx * 0.1 + 0.2 + i * 0.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
