import React, { useState, useEffect, useRef } from 'react'
import './experience.scss'

export default function Experience() {
  const [expandedCards, setExpandedCards] = useState({})
  const cardRefs = useRef([])

  const data = [
    {
      id: '1',
      img: 'assets/cognizant.svg',
      desc: 'As a Front End Web Developer at Cognizant, I build responsive, high-performance web applications using React, Zustand, Redux, and Redux Toolkit for scalable state management. I craft pixel-perfect, accessible interfaces with CSS, SCSS, and modern JavaScript, and leverage AI agents to accelerate development, automate testing, and ensure cross-browser compatibility across all devices.',
      title: 'Front End Web Developer',
      company: 'Cognizant'
    },
    {
      id: '2',
      img: 'assets/logo-infosys.png',
      desc: 'I enjoyed two years at Infosys as a Front End Developer, crafting responsive web interfaces with modern technologies. I focused on meeting client needs and maintaining industry standards',
      title: 'Systems Engineer',
      company: 'Infosys'
    },
    {
      id: '3',
      img: 'assets/oltutor.png',
      desc: 'For 2 years I have been an online tutor, teaching Science, Math, and English to middle-grade students. I have focused on fostering academic growth and making complex concepts accessible in an engaging online setting.',
      title: 'Freelance Online Tutor',
      company: 'Self-Employed'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-id')
          if (!entry.isIntersecting) {
            setExpandedCards((prev) => ({ ...prev, [id]: false }))
          }
        })
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      }
    )

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="experience" id="experience">
      <h1>Work <span>Experience</span></h1>
      <div className="container">
        {data.map((d, index) => (
          <div
            className={`card ${expandedCards[d.id] ? 'expanded' : ''}`}
            key={d.id}
            data-id={d.id}
            ref={(el) => (cardRefs.current[index] = el)}
            onClick={() => toggleCard(d.id)}
          >
            <div className="top">
              <div className="logoWrapper">
                <img src={d.img} className="user" alt={d.title} />
              </div>
            </div>
            <div className="center">
              <p>{d.desc}</p>
            </div>
            <div className="bottom">
              <h3>{d.title}</h3>
              <span className="company">{d.company}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}