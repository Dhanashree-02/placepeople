import React from 'react'

const stats = [
  { k:'98%', sub:'Client satisfaction' },
  { k:'3x', sub:'Avg. faster load times' },
  { k:'+200%', sub:'Leads after redesign' },
  { k:'< 4 wks', sub:'Typical turnaround' },
]

export default function Stats(){
  return (
    <section className="stats">
      <div className="container">
        <div className="card">
          <div className="grid">
            {stats.map((s,i)=>(
              <div className="kpi" key={i} data-aos="zoom-in">
                <b style={{fontSize:32}}>{s.k}</b>
                <small>{s.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
