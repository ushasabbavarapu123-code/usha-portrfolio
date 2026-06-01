import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects({ isDark }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Financial Sentiment Analysis Using NLP',
      description: 'AI-powered system that analyzes financial news and predicts market sentiment using Natural Language Processing.',
      tech: ['Python', 'NLP', 'Machine Learning', 'Pandas', 'Scikit-learn'],
      liveUrl: 'file:///C:/Users/ushas/OneDrive/Desktop/Usha%20Project/index.html',
      codeUrl: 'https://github.com/ushasabbavarapu123-code/Financial-Sentiment-Analysis-Using-NLP.git',
      color: { from: '#3B82F6', to: '#06B6D4' },
      icon: '📊'
    },
    {
      id: 2,
      title: 'Retail Inventory Management System',
      description: 'Enterprise-scale inventory management using DALC architecture with real-time data analytics and reporting.',
      tech: ['SQL', 'Python', 'Data Analytics', 'Excel', 'Business Intelligence'],
      liveUrl: '#',
      codeUrl: 'https://github.com',
      color: { from: '#06B6D4', to: '#8B5CF6' },
      icon: '📦'
    }
  ]

  // Project SVG illustration
  const ProjectIllustration = ({ icon, colors }) => (
    <svg width="100%" height="200" viewBox="0 0 300 200" className="w-full">
      <defs>
        <linearGradient id={`grad-${icon}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.from} />
          <stop offset="100%" stopColor={colors.to} />
        </linearGradient>
      </defs>

      {/* Background geometric shapes */}
      <motion.circle
        cx="60"
        cy="60"
        r="40"
        fill={`url(#grad-${icon})`}
        opacity="0.3"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.rect
        x="180"
        y="40"
        width="80"
        height="80"
        fill={`url(#grad-${icon})`}
        opacity="0.2"
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.polygon
        points="150,150 180,130 210,150 195,175 165,175"
        fill={`url(#grad-${icon})`}
        opacity="0.25"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Center icon */}
      <text
        x="150"
        y="100"
        fontSize="60"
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
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  return (
    <motion.section
      ref={ref}
      id="projects"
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
              What I've Built
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className={`relative group rounded-lg overflow-hidden cursor-pointer ${isDark ? 'bg-slate-900' : 'bg-white'} border border-slate-700 transition-all`}
              variants={fadeInUp}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ y: -8 }}
            >
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${project.color.from}, ${project.color.to})`,
                  padding: '2px'
                }}
                animate={hoveredProject === project.id ? { opacity: 0.2 } : { opacity: 0 }}
              />

              <div className="relative p-6">
                {/* Project illustration */}
                <motion.div
                  className="mb-6 h-40 -mx-6 -mt-6 bg-gradient-to-br opacity-80"
                  animate={hoveredProject === project.id ? { scale: 1.05 } : { scale: 1 }}
                >
                  <ProjectIllustration
                    icon={project.icon}
                    colors={project.color}
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-slate-400 mb-4">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-slate-700/50 text-cyan-400"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ delay: idx * 0.1 + i * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Links */}
                <motion.div
                  className="flex gap-4 pt-4 border-t border-slate-700"
                  initial={{ opacity: 0 }}
                  animate={hoveredProject === project.id ? { opacity: 1 } : { opacity: 0.6 }}
                >
                  {project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  )}
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <Github size={16} />
                    <span className="text-sm">View Code</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div className="text-center mt-12" variants={fadeInUp}>
          <p className="text-slate-400 mb-4">
            Interested in seeing more? Check out my GitHub for additional projects.
          </p>
          <motion.a
            href="https://github.com/ushasabbavarapu123-code"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg font-semibold hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            Explore GitHub
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  )
}
