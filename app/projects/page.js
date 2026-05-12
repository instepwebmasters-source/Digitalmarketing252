'use client'
import { motion } from 'framer-motion'

const projects = [
  {
    emoji: '🛒',
    imgClass: 'project-img-1',
    tags: ['Next.js', 'MongoDB', 'Tailwind'],
    title: 'E-Commerce Platform',
    desc: 'A full-stack e-commerce platform with cart, authentication, and payment integration. Clean UI and fast performance.',
    demo: '#',
    code: '#',
  },
  {
    emoji: '📊',
    imgClass: 'project-img-2',
    tags: ['React', 'Node.js', 'Chart.js'],
    title: 'Analytics Dashboard',
    desc: 'An interactive admin dashboard with real-time data visualization, user management, and detailed analytics reports.',
    demo: '#',
    code: '#',
  },
  {
    emoji: '💬',
    imgClass: 'project-img-3',
    tags: ['React', 'Socket.io', 'Express'],
    title: 'Real-Time Chat App',
    desc: 'A real-time messaging application with rooms, file sharing, and emoji support. Built with WebSockets for instant delivery.',
    demo: '#',
    code: '#',
  },
  {
    emoji: '📝',
    imgClass: 'project-img-1',
    tags: ['Next.js', 'Markdown', 'Firebase'],
    title: 'Blog Platform',
    desc: 'A modern blogging platform with markdown support, authentication, and a rich text editor for creating content.',
    demo: '#',
    code: '#',
  },
  {
    emoji: '🌤',
    imgClass: 'project-img-2',
    tags: ['React', 'OpenWeather API', 'Tailwind'],
    title: 'Weather App',
    desc: 'A beautiful weather application with location-based forecasts, hourly updates, and animated weather icons.',
    demo: '#',
    code: '#',
  },
  {
    emoji: '🎵',
    imgClass: 'project-img-3',
    tags: ['React', 'Spotify API', 'Node.js'],
    title: 'Music Player',
    desc: 'A Spotify-integrated music player with playlists, queue management, and real-time lyrics display.',
    demo: '#',
    code: '#',
  },
]

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-tag" style={{ justifyContent: 'center' }}>My Work</div>
        <h2 className="section-title">Featured Projects</h2>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            <div className={`project-img ${project.imgClass}`}>
              {project.emoji}
            </div>
            <div className="project-body">
              <div className="project-tags">
                {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-links">
                <a href={project.demo} className="proj-link">
                  <i className="fas fa-external-link-alt" /> Live Demo
                </a>
                <a href={project.code} className="proj-link">
                  <i className="fab fa-github" /> Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
