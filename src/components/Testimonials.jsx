import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Quote } from 'lucide-react'

export default function Testimonials({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const testimonials = [
    {
      quote: 'Usha consistently brings dedication and creativity to every project she works on. Her analytical mindset combined with practical problem-solving skills make her an excellent team member.',
      author: 'Project Mentor',
      role: 'Technical Lead',
      icon: '⭐'
    },
    {
      quote: 'A quick learner with strong analytical thinking and excellent teamwork skills. Usha demonstrates remarkable ability to adapt to new technologies and handle complex data challenges.',
      author: 'Training Coordinator',
      role: 'Internshala',
      icon: '🎯'
    },
    {
      quote: 'What impresses me most about Usha is her systematic approach to learning and her commitment to continuous improvement. She breaks down complex problems methodically and executes solutions efficiently.',
      author: 'Project Mentor',
      role: 'Deloitte',
      icon: '🚀'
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
      <div className="container-lg">
        {/* Section title */}
        <motion.div className="mb-16 text-center" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
              What Others Say
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto" />
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className={`p-8 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} hover:border-cyan-500 transition-colors relative`}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              {/* Quote icon */}
              <motion.div
                className="text-cyan-500 mb-4 text-4xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ delay: idx * 0.15 + 0.2 }}
              >
                {testimonial.icon}
              </motion.div>

              {/* Quote text */}
              <motion.p
                className="text-slate-300 mb-6 italic leading-relaxed"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: idx * 0.15 + 0.1 }}
              >
                "{testimonial.quote}"
              </motion.p>

              {/* Author */}
              <motion.div
                className="flex items-center gap-3 pt-4 border-t border-slate-700"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: idx * 0.15 + 0.2 }}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.author}</p>
                  <p className="text-xs text-slate-400">{testimonial.role}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
