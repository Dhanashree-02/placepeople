import React from 'react'
import { FaFeatherAlt, FaLaptopCode, FaBullhorn, FaPalette, FaSearch, FaMobileAlt } from 'react-icons/fa'

const list = [
  { icon: <FaFeatherAlt />, title: 'Branding', desc: 'Logos, typography, color, and complete brand systems.' },
  { icon: <FaLaptopCode />, title: 'Web Design', desc: 'Clean, responsive websites built for conversions.' },
  { icon: <FaMobileAlt />, title: 'Web Apps', desc: 'React frontends with fast, modern stacks.' },
  { icon: <FaPalette />, title: 'UI/UX', desc: 'Prototyping, design systems, and user research.' },
  { icon: <FaSearch />, title: 'SEO', desc: 'Technical SEO, speed, and on-page improvements.' },
  { icon: <FaBullhorn />, title: 'Marketing', desc: 'Campaigns, landing pages, and analytics.' }
]

export default function Services(){
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <span className="badge">What we do</span>
            <h2>Services</h2>
          </div>
        </div>
        <div className="grid">
          {list.map((s,i)=>(
            <div className="card" key={i} data-aos="zoom-in">
              <div style={{fontSize:24, opacity:.9}}>{s.icon}</div>
              <h3 style={{marginTop:10}}>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
