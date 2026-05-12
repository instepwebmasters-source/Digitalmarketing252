'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="home-section">
      {/* Portrait Side */}
      <div className="home-portrait">
       <div className="portrait-placeholder">
  <Image 
    src="/image/digital_marketer_avatar.svg" 
    alt="Digital Marketer Avatar"
    width={500}
    height={500}
    style={{ borderRadius: '50%' }}
  />
</div>

        {/* Rotating Hire Me Badge */}
        <div className="hire-badge">
          <svg className="hire-badge-text" viewBox="0 0 110 110">
            <defs>
              <path id="circlePath" d="M55,55 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
            </defs>
            <text fontFamily="Syne" fontSize="11" fill="white" fontWeight="600" letterSpacing="3">
              <textPath href="#circlePath">Digital Marketing • SEO Expert •</textPath>
            </text>
          </svg>
          <div className="hire-badge-center">HIRE<br />ME</div>
        </div>
      </div>

      {/* Content Side */}
      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          Grow Your Business With Smart Digital Marketing.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          We help brands grow online through result-driven digital marketing strategies — SEO, social media, paid ads, and more. Let's take your business to the next level.
        </motion.p>
        <motion.div
          className="home-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <Link href="/projects" className="btn-primary">
            <i className="fas fa-external-link-alt" style={{ fontSize: '0.8rem' }} /> Projects
          </Link>
          <Link href="/contact" className="btn-link">Contact</Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
