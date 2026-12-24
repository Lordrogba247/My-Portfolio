import { useEffect, useRef } from 'react'
import './App.css'
import Hero from './port/Hero/Hero'
import Stats from './port/Stats/Stats'
import Projects from './port/Projects/Projects'
import Do from './port/Do/Do'
import Work from './port/Work/Work'
import Testimonials from './port/Testimonial/Testimonials'
import Contact from './port/Contact/Contact'
import Footer from './port/Footer/Footer'
import Navbar from './port/Navbar/Navbar'

const SKILLS = [
  'React', 'JavaScript', 'HTML', 'CSS', 'Photoshop', 'Illustrator',
  'CorelDRAW', 'Canva', 'GitHub', 'Vercel',
]

function SkillsMarquee() {
  const row = [...SKILLS, ...SKILLS]
  return (
    <div className="skills-marquee" aria-label="Skills and tools">
      <div className="skills-marquee-track">
        {row.map((skill, i) => (
          <span className="skills-marquee-item" key={`${skill}-${i}`} aria-hidden={i >= SKILLS.length}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function App() {
  const canvasRef = useRef(null)

  // Smooth scroll reveals for sections without their own observer.
  // Classes are added from JS only, so content is never hidden without it.
  useEffect(() => {
    const targets = document.querySelectorAll(
      '.stats-section, .do-section, .work-section, .t-section, .contact-section, .footer'
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    targets.forEach((el) => {
      el.classList.add('reveal-init')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId
    let embers = [], streaks = []
    let ox = 0, oy = 0, tx = 0, ty = 0

    const onMouse = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 14
      ty = (e.clientY / window.innerHeight - 0.5) * 8
    }
    if (!reduced) window.addEventListener('mousemove', onMouse, { passive: true })

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const buildEmbers = () => {
      embers = []
      const n = Math.min(220, Math.floor((canvas.width * canvas.height) / 9000))
      for (let i = 0; i < n; i++) {
        embers.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.6 + 0.3,
          alpha: Math.random() * 0.7 + 0.15,
          spd: Math.random() * 0.006 + 0.002,
          ph: Math.random() * Math.PI * 2,
          dep: Math.random() * 0.55 + 0.35,
          warm: Math.random() < 0.55,
        })
      }
    }

    const maybeStreak = () => {
      if (Math.random() < 0.012) {
        streaks.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.45,
          angle: Math.PI / 5,
          spd: 10 + Math.random() * 9,
          life: 0,
          maxLife: 50 + (Math.random() * 20 | 0),
          tail: 65 + Math.random() * 65,
        })
      }
    }

    let t = 0
    const draw = () => {
      t += 0.007
      ox += (tx - ox) * 0.038
      oy += (ty - oy) * 0.038

      const bg = ctx.createLinearGradient(0, 0, canvas.width * 0.3, canvas.height)
      bg.addColorStop(0, '#180d06')
      bg.addColorStop(0.35, '#241407')
      bg.addColorStop(0.65, '#33200f')
      bg.addColorStop(1, '#1e1208')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const glow = ctx.createRadialGradient(
        canvas.width * 0.78, canvas.height * 0.18, 0,
        canvas.width * 0.78, canvas.height * 0.18, canvas.width * 0.55
      )
      glow.addColorStop(0, 'rgba(245,130,31,0.10)')
      glow.addColorStop(0.55, 'rgba(217,108,20,0.04)')
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const glow2 = ctx.createRadialGradient(
        canvas.width * 0.06, canvas.height * 0.88, 0,
        canvas.width * 0.06, canvas.height * 0.88, canvas.width * 0.55
      )
      glow2.addColorStop(0, 'rgba(232,161,60,0.07)')
      glow2.addColorStop(0.6, 'rgba(160,90,25,0.03)')
      glow2.addColorStop(1, 'transparent')
      ctx.fillStyle = glow2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      embers.forEach((s) => {
        const flicker = 0.4 + 0.6 * Math.sin(t * s.spd * 60 + s.ph)
        ctx.beginPath()
        ctx.arc(s.x + ox * s.dep, s.y + oy * s.dep, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.warm
          ? `rgba(255,166,88,${s.alpha * flicker})`
          : `rgba(247,234,217,${s.alpha * flicker * 0.8})`
        ctx.fill()
      })

      if (!reduced) {
        maybeStreak()
        streaks = streaks.filter((s) => s.life < s.maxLife)
        streaks.forEach((s) => {
          s.life++
          s.x += Math.cos(s.angle) * s.spd
          s.y += Math.sin(s.angle) * s.spd
          const alpha = 1 - s.life / s.maxLife
          const tailX = s.x - Math.cos(s.angle) * s.tail
          const tailY = s.y - Math.sin(s.angle) * s.tail
          const g = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
          g.addColorStop(0, 'rgba(245,130,31,0)')
          g.addColorStop(0.7, `rgba(245,130,31,${alpha * 0.55})`)
          g.addColorStop(1, `rgba(255,214,170,${alpha})`)
          ctx.beginPath()
          ctx.moveTo(tailX, tailY)
          ctx.lineTo(s.x, s.y)
          ctx.strokeStyle = g
          ctx.lineWidth = 1.6
          ctx.stroke()
        })
        animId = requestAnimationFrame(draw)
      }
    }

    const onVisibility = () => {
      if (reduced) return
      if (document.hidden) {
        cancelAnimationFrame(animId)
      } else {
        animId = requestAnimationFrame(draw)
      }
    }

    resize()
    buildEmbers()
    draw()

    const onResize = () => { resize(); buildEmbers(); if (reduced) draw() }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouse)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="app-root">
      <canvas ref={canvasRef} className="app-canvas" aria-hidden="true" />
      <Navbar />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="stats">
          <Stats />
        </section>

        <SkillsMarquee />

        <section id="projects">
          <Projects />
        </section>

        <section id="do">
          <Do />
        </section>

        <section id="work">
          <Work />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
