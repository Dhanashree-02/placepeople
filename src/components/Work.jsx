import React from 'react'

const items = [
  { src:'/images/work-1.jfif', title:'E-commerce Redesign' },
  { src:'/images/work-2.jfif', title:'SaaS Marketing Site' },
  { src:'/images/work-3.jfif', title:'Fintech Dashboard' },
  { src:'/images/work-4.jfif', title:'Healthcare Portal' },
]

export default function Work(){
  return (
    <section id="work" className="work">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <span className="badge">Selected</span>
            <h2>Work</h2>
          </div>
          <a href="#contact" className="btn">Request a quote</a>
        </div>

        <div className="grid">
          {items.map((it, i)=>(
            <div className="item" key={i} data-aos="fade-up">
              <img src={it.src} alt={it.title} />
              <div className="overlay"><h4>{it.title}</h4></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
