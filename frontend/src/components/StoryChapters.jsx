import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiArrowDownRight } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const CHAPTERS = [
  {
    id: 'chapter-coffee',
    tag: '02 · Coffee Based',
    headline: 'Brewed to Perfection.',
    subtitle: 'Traditional South Indian decoction, frothed slow and poured with rich golden crema.',
    video: '/videos/hero-coffee.mp4',
    poster: '/images/filter-coffee.jpg',
    bgClass: 'bg-[#2C1E16] text-cream',
    accentClass: 'text-gold',
  },
]

export default function StoryChapters() {
  const containerRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !containerRef.current) return

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.story-panel')
      panels.forEach((panel) => {
        const text = panel.querySelector('.story-text')
        const media = panel.querySelector('.story-media')

        if (text) {
          gsap.fromTo(
            text,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 72%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      {CHAPTERS.map((ch) => (
        <section
          key={ch.id}
          id={ch.id}
          className={`story-panel relative min-h-[85vh] flex items-center overflow-hidden ${ch.bgClass}`}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={ch.poster}
            className="story-media absolute inset-0 w-full h-full object-cover opacity-55"
          >
            <source src={ch.video} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent pointer-events-none" />

          <div className="story-text relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
            <div className="max-w-2xl">
              <p className={`font-mono text-xs uppercase tracking-[0.28em] mb-4 ${ch.accentClass}`}>
                {ch.tag}
              </p>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.04] mb-6">
                {ch.headline}
              </h2>
              <p className="text-cream/80 font-body text-lg sm:text-xl leading-relaxed mb-9 max-w-xl">
                {ch.subtitle}
              </p>
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 bg-cream text-ink px-7 py-3.5 rounded-full font-body text-sm font-semibold hover:bg-gold transition-colors shadow-lg"
              >
                <span>Explore Menu</span>
                <FiArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
