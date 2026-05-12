'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
})

const skills = [
  {
    icon: '⚡',
    title: 'Frontend',
    items: [
      { name: 'HTML / CSS', pct: 95 },
      { name: 'JavaScript', pct: 88 },
      { name: 'React.js', pct: 85 },
      { name: 'Next.js', pct: 80 },
    ],
  },
  {
    icon: '🛠',
    title: 'Backend',
    items: [
      { name: 'Node.js', pct: 82 },
      { name: 'Express.js', pct: 78 },
      { name: 'MongoDB', pct: 75 },
      { name: 'SQL', pct: 70 },
    ],
  },
  {
    icon: '🎨',
    title: 'Design & Tools',
    items: [
      { name: 'Figma', pct: 85 },
      { name: 'Tailwind CSS', pct: 90 },
      { name: 'Git / GitHub', pct: 88 },
      { name: 'Framer Motion', pct: 72 },
    ],
  },
]

function SkillBar({ pct }) {
  const barRef = useRef(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.width = pct + '%'
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [pct])

  return (
    <div className="skill-bar">
      <div ref={barRef} className="skill-fill" style={{ width: 0 }} />
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* About Section */}
      <div className="about-section">
        <motion.div {...fadeUp(0)}>
          <div className="section-tag">Who We Are</div>
          <h2 className="section-title">About<br />Digital Marketing</h2>
          <p className="about-text">
            We are a passionate Digital Marketing agency dedicated to helping businesses grow online. From SEO to social media management, we craft strategies that deliver real results.
          </p>
          <p className="about-text">
            With years of experience in online marketing, we bring creativity and data-driven insights together to maximize your brand&apos;s reach and engagement across all digital platforms.
          </p>
          <div className="about-stats">
            {[
              { num: '5+', label: 'Years Experience' },
              { num: '20+', label: 'Projects Completed' },
              { num: '50+', label: 'Happy Clients' },
              { num: '5+', label: 'Technologies' },
            ].map((s, i) => (
              <div key={i} className="stat-box">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="about-img-side" {...fadeUp(0.2)}>
          <div className="about-card">
            <h3>Personal Info</h3>
            {[
              { key: 'Name', val: 'Digital Marketing' },
              { key: 'Role', val: 'Digital Marketing Expert' },
              { key: 'Location', val: 'India' },
              { key: 'Phone', val: '092893 73887' },
              { key: 'Email', val: 'onlinemarket252@gmail.com' },
              { key: 'Available', val: '✔ For Hire', color: '#4ade80' },
            ].map((row) => (
              <div key={row.key} className="info-row">
                <span className="info-key">{row.key}</span>
                <span className="info-val" style={row.color ? { color: row.color } : {}}>{row.val}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="skills-header">
          <div className="section-tag" style={{ justifyContent: 'center' }}>What I Know</div>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="skill-category"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <h3><span>{cat.icon}</span> {cat.title}</h3>
              {cat.items.map((item) => (
                <div key={item.name} className="skill-item">
                  <div className="skill-info">
                    <span>{item.name}</span>
                    <span className="skill-pct">{item.pct}%</span>
                  </div>
                  <SkillBar pct={item.pct} />
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
