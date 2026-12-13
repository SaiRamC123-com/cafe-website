import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDownRight } from 'react-icons/fi'

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false)
  const videoRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => {
      mq.removeEventListener('change', onChange)
    }
  }, [])

  function handleVideoTimeUpdate() {
    const video = videoRef.current
    const audio = audioRef.current
    if (!video || !audio) return

    // Play pouring sound only during the tea-pouring segment
    const isPouring = video.currentTime >= 1.5 && video.currentTime <= 9.0
    if (isPouring) {
      if (audio.paused) {
        audio.volume = 0.85
        audio.play().catch(() => {})
      }
    } else if (!audio.paused) {
      audio.pause()
      audio.currentTime = 0
    }
  }

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-ink text-cream">
      {/* Full-screen Cinematic Tea-Making Video Background */}
      {!reducedMotion ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onTimeUpdate={handleVideoTimeUpdate}
          preload="metadata"
          poster="/images/kings-chai.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/indian-tea-making.mp4" type="video/mp4" />
        </video>
      ) : (
        <img
          src="/images/kings-chai.jpg"
          alt="Freshly brewed Indian chai"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Subtle Dark Editorial Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/80 pointer-events-none" />

      {/* Centered Cinematic Text Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-gold mb-5"
        >
          Velvet &amp; Bean · Artisanal Chai &amp; Coffee
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream leading-[1.05] tracking-tight"
        >
          Not Just Tea.{' '}
          <span className="italic text-gold block sm:inline">An Experience.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-6 max-w-xl mx-auto text-cream/85 text-lg sm:text-xl font-body leading-relaxed"
        >
          Freshly brewed, passionately crafted, served with warmth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href="#menu"
            className="inline-flex items-center gap-2.5 bg-gold text-ink px-8 py-4 rounded-full font-body text-sm font-semibold hover:bg-cream transition-colors shadow-xl"
          >
            <span>Explore Our Menu</span>
            <FiArrowDownRight size={17} />
          </motion.a>
          <a
            href="#signature"
            className="inline-flex items-center px-7 py-4 rounded-full font-body text-sm font-medium text-cream border border-cream/35 bg-ink/30 backdrop-blur-sm hover:border-gold hover:text-gold transition-colors"
          >
            Order Your Favourite
          </a>
        </motion.div>
      </div>

      {!reducedMotion && (
        <audio
          ref={audioRef}
          src="/audio/kulhad-tea-pour.mp3"
          preload="auto"
          playsInline
        />
      )}
    </section>
  )
}
