import React from 'react'

export default function About(){
  return (
    <section id="about">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <span className="badge">Who we are</span>
            <h2>About Us</h2>
          </div>
        </div>

        <div className="grid" style={{gridTemplateColumns:'1.1fr .9fr', alignItems:'center'}}>
          <div className="card" data-aos="fade-right">
            <h3>Strategy, design & development — under one roof.</h3>
            <p>
              We help teams define their voice, design beautiful brand systems, and ship
              high-performing websites. Clear process. Measurable results.
            </p>
            <ul style={{margin:0, paddingLeft:18, color:'var(--muted)'}}>
              <li>Brand identity & guidelines</li>
              <li>Website design & development</li>
              <li>SEO & performance optimization</li>
            </ul>
          </div>
          <div className="card" data-aos="fade-left">
            <img src="/images/about.jfif" alt="About" />
          </div>
        </div>
      </div>
    </section>
  )
}
