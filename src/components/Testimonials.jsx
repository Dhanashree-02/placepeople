import React from 'react'

const items = [
  {
    quote: "They delivered a stunning website that actually moves our metrics. Clear process, great communication.",
    author: "A. Sharma",
    role: "CMO, FinEdge",
    avatar: "/images/avatar-1.jfif"
  },
  {
    quote: "Best agency experience we’ve had — fast, thoughtful and on brand from day one.",
    author: "R. Mehta",
    role: "Founder, Shopster",
    avatar: "/images/avatar-2.jfif"
  }
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <span className="badge">Kind words</span>
            <h2>Testimonials</h2>
          </div>
        </div>

        <div className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          {items.map((t,i)=>(
            <div className="card" key={i} data-aos="fade-up">
              <div style={{display:'flex', gap:14, alignItems:'center', marginBottom:8}}>
                <img src={t.avatar} alt={t.author} width="44" height="44" style={{borderRadius:12}}/>
                <div>
                  <strong>{t.author}</strong><br/>
                  <small>{t.role}</small>
                </div>
              </div>
              <p className="quote">“{t.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
