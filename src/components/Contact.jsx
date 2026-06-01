import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Mail, Linkedin, Github, Phone, Download, Send } from 'lucide-react'

export default function Contact({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [isHovered, setIsHovered] = useState(null)

  const contacts = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'ushasabbavarapu123@gmail.com',
      link: 'mailto:ushasabbavarapu123@gmail.com',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: '+91 96522 48949',
      link: 'tel:+919652248949',
      color: 'from-cyan-500 to-green-500'
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/usha-sabbavarapu-63733930b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      color: 'from-blue-600 to-blue-400'
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: 'GitHub',
      value: '@ushasabbavarapu123',
      link: 'https://github.com/ushasabbavarapu123-code',
      color: 'from-slate-600 to-slate-400'
    }
  ]

  // Email reveal SVG
  const EmailSVG = ({ revealed }) => (
    <svg width="100%" height="200" viewBox="0 0 400 200" className="w-full max-w-md mx-auto">
      <defs>
        <linearGradient id="emailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Envelope */}
      <motion.g
        animate={revealed ? { rotateY: 180 } : { rotateY: 0 }}
        transition={{ duration: 0.6 }}
      >
        <rect x="50" y="50" width="300" height="120" rx="10" fill="none" stroke="url(#emailGradient)" strokeWidth="2" />
        <polyline points="50,50 200,120 350,50" fill="none" stroke="url(#emailGradient)" strokeWidth="2" />

        {/* Email text inside */}
        {revealed && (
          <motion.text
            x="200"
            y="110"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="16"
            fontWeight="600"
            fill="#06B6D4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ushasabbavarapu123@gmail.com
          </motion.text>
        )}
      </motion.g>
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
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  return (
    <motion.section
      ref={ref}
      id="contact"
      className={`section-padding ${isDark ? 'bg-gradient-to-b from-slate-800/50 to-slate-900' : 'bg-gradient-to-b from-slate-100 to-white'}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container-lg">
        {/* Section title */}
        <motion.div className="mb-16 text-center" variants={fadeInUp}>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
              Let's Build Something
            </span>
          </h2>
          <p className="text-lg text-slate-400 mb-4">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Main CTA */}
        <motion.div className="max-w-2xl mx-auto mb-16 text-center" variants={fadeInUp}>
          <p className="text-xl text-slate-300 mb-8">
            Feel free to reach out through any of these channels. I respond to every message.
          </p>

          <motion.a
            href="mailto:ushasabbavarapu123@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg font-bold text-lg hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Send size={20} />
            Send me an email
          </motion.a>
        </motion.div>

        {/* Contact methods grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-16">
          {contacts.map((contact, idx) => (
            <motion.a
              key={idx}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 rounded-lg border border-slate-700 ${isDark ? 'bg-slate-800/50' : 'bg-white'} hover:border-cyan-500 transition-colors group`}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              onMouseEnter={() => setIsHovered(idx)}
              onMouseLeave={() => setIsHovered(null)}
            >
              <motion.div
                className={`text-transparent bg-clip-text bg-gradient-to-r ${contact.color} mb-3 inline-block`}
                animate={isHovered === idx ? { scale: 1.2 } : { scale: 1 }}
              >
                {contact.icon}
              </motion.div>

              <h3 className="text-lg font-bold mb-1 text-slate-200">{contact.label}</h3>
              <p className="text-sm text-slate-400 group-hover:text-cyan-400 transition-colors">
                {contact.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Resume download */}
        <motion.div className="max-w-2xl mx-auto text-center" variants={fadeInUp}>
          <div className={`p-8 rounded-lg border-2 border-dashed border-slate-700 ${isDark ? 'bg-slate-800/30' : 'bg-slate-50'}`}>
            <p className="text-slate-400 mb-4">Want to dive deeper?</p>
            <motion.a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 transition-colors font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              Download My Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div className="mt-16 pt-8 border-t border-slate-700 text-center" variants={fadeInUp}>
          <p className="text-sm text-slate-500">
            Designed & built with{' '}
            <span className="text-cyan-400">React</span>, <span className="text-blue-400">Framer Motion</span>, and{' '}
            <span className="text-cyan-500">creativity</span> ✨
          </p>
          <p className="text-xs text-slate-600 mt-2">
            © {new Date().getFullYear()} Usha Sabbavarapu. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
