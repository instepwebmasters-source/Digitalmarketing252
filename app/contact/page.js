'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import emailjs from '@emailjs/browser'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)

    emailjs.send(
      'service_pieb4k8',
      'template_jdc7yk3',
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      },
      'gBfO-n2NNbCgss5EQ'
    )
    .then(() => {
      alert('Message sent! I will get back to you soon.')
      setForm({ name: '', email: '', phone: '', message: '' })
    })
    .catch(() => {
      alert('Something went wrong. Please try again.')
    })
    .finally(() => setSending(false))
  }

  return (
    <div className="contact-section">
      <motion.div
        className="contact-info"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-tag">Get In Touch</div>
        <h2>Let&apos;s Work<br />Together</h2>
        <p>Have a project in mind? We&apos;d love to hear about it. Send us a message and let&apos;s grow your business together.</p>

        {[
          { icon: 'fa-envelope', label: 'Email', value: 'onlinemarket252@gmail.com' },
          { icon: 'fa-phone', label: 'Phone', value: '092893 73887' },
          { icon: 'fa-map-marker-alt', label: 'Location', value: 'India' },
        ].map(item => (
          <div key={item.label} className="contact-item">
            <div className="contact-icon">
              <i className={`fas ${item.icon}`} />
            </div>
            <div className="contact-item-text">
              <p>{item.label}</p>
              <p>{item.value}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text" name="name" placeholder="Your name"
                value={form.name} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email" name="email" placeholder="Your email"
                value={form.email} onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel" name="phone" placeholder="Your phone number"
              value={form.phone} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message" placeholder="Tell me about your project..."
              value={form.message} onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="submit-btn"
            disabled={sending}
            style={{ opacity: sending ? 0.7 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}
          >
            {sending ? 'Sending...' : 'Send Message'}
            {!sending && <i className="fas fa-arrow-right" style={{ marginLeft: '0.5rem' }} />}
          </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}