import React, { useState } from 'react'

export default function Contact(){
  const [status, setStatus] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    // Replace with your backend/Email API (Formspree, Resend, etc.)
    setTimeout(()=> setStatus('Thanks! We’ll be in touch shortly.'), 600)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <span className="badge">Let’s talk</span>
            <h2>Contact</h2>
          </div>
        </div>

        <div className="card">
          <form onSubmit={submit}>
            <input className="input" type="text" name="name" placeholder="Full name" required />
            <input className="input" type="email" name="email" placeholder="Email address" required />
            <input className="input" type="text" name="company" placeholder="Company" />
            <input className="input" type="text" name="budget" placeholder="Budget (₹ / $)" />
            <textarea className="textarea" name="message" placeholder="Tell us about your project..." required />
            <div style={{display:'flex', gap:12, alignItems:'center'}}>
              <button className="btn" type="submit">Send message</button>
              {status && <small>{status}</small>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
