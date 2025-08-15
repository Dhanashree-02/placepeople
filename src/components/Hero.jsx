import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

export default function Hero(){
  return (
    <section className="hero" id="home">
      <div className="container hero-wrap">
        <div data-aos="fade-right">
          <span className="badge">Creative Agency</span>
          <h1 style={{marginTop:12}}>We design brands and build modern websites.</h1>
          <p style={{maxWidth:560}}>
            From strategy to pixels, we craft clear, conversion-focused experiences
            for ambitious businesses.
          </p>
          <div style={{display:'flex', gap:12, marginTop:18}}>
            <a href="#contact" className="btn">Start a Project <FaArrowRight style={{marginLeft:8}} /></a>
            <a href="#work" className="btn" style={{background:'rgba(255,255,255,.06)'}}>See our work</a>
          </div>
          <div className="kpis">
            <div className="kpi"><small>Projects</small><b>150+</b></div>
            <div className="kpi"><small>Avg. Rating</small><b>4.9/5</b></div>
            <div className="kpi"><small>Years</small><b>6+</b></div>
          </div>
        </div>

        <div className="media" data-aos="fade-left">
          <img src="/images/hero.jfif" alt="Showcase" loading="eager" />
        </div>
      </div>
    </section>
  )
}
