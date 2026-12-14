import React, { useState, useEffect, useRef } from 'react'
import './skills.scss'

export default function Skills() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [expandedCards, setExpandedCards] = useState({})
  const cardRefs = useRef({})

  const data = [
    {
      id: '1',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      title: 'HTML',
      desc: 'Skilled in HTML capable of creating well-structured and semantic webpages with a variety of tags and attributes',
      img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      title: 'CSS',
      desc: 'I leverage my CSS expertise to design visually appealing and responsive websites. With a keen eye for detail and a passion for creating seamless user experiences, I excel in crafting interfaces that are both beautiful and functional',
      img: 'https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      title: 'JavaScript',
      desc: 'I specialize in JavaScript, crafting dynamic web applications that engage users with interactive features. I excel in solving complex problems efficiently, ensuring scalable and robust code.',
      img: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      title: 'React.js',
      desc: 'In React.js, I excel at crafting responsive, modular components for dynamic web applications. My skills include optimizing performance and proficiently managing state for enhanced user interactions.',
      img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop'
    },
    {
      id: '5',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
      title: 'Redux Toolkit',
      desc: 'I specialize in Redux Toolkit for streamlined state management in React.js, ensuring scalable and maintainable applications with predictable data flow.',
      img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop'
    },
    {
      id: '6',
      icon: 'assets/zustand.jpg',
      title: 'Zustand',
      desc: 'I use Zustand for lightweight, performant state management in React. Its minimal API and store-based architecture make state handling clean, scalable, and easy to maintain across complex applications.',
      img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop'
    }
  ]

  const handleClick = (way) => {
    if (way === 'left') {
      setCurrentSlide(currentSlide > 0 ? currentSlide - 1 : data.length - 1)
    } else {
      setCurrentSlide(currentSlide < data.length - 1 ? currentSlide + 1 : 0)
    }
  }

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }))
  }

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

    Object.values(cardRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="skills" id="skills">
      <div
        className="slider"
        style={{ transform: `translateX(-${currentSlide * 100}vw)` }}
      >
        {data.map((d) => (
          <div className="container" key={d.id}>
            <div
              className={`item ${expandedCards[d.id] ? 'expanded' : ''}`}
              key={d.id}
              data-id={d.id}
              ref={(el) => (cardRefs.current[d.id] = el)}
              onClick={() => toggleCard(d.id)}
            >
              <div className="left">
                <div className="leftContainer">
                  <div className="imgContainer">
                    <img src={d.icon} alt={d.title} />
                  </div>
                  <h2>{d.title}</h2>
                  <p>{d.desc}</p>
                </div>
              </div>
              <div className="right">
                <img src={d.img} alt={d.title} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <img
        src="assets/arrow.png"
        className="arrow left"
        alt="Previous skill"
        onClick={() => handleClick('left')}
      />
      <img
        src="assets/arrow.png"
        className="arrow right"
        alt="Next skill"
        onClick={() => handleClick('right')}
      />
    </div>
  )
}