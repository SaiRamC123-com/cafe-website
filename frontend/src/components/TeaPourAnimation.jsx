import { motion } from 'framer-motion'

export default function TeaPourAnimation() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full aspect-[4/3] rounded-[2.25rem] overflow-hidden shadow-2xl border border-line bg-gradient-to-br from-[#2C1E16] via-[#3E2723] to-[#1D130E] flex items-center justify-center p-6"
    >
      {/* Warm golden café backlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(212,163,89,0.28),transparent_65%)] pointer-events-none" />

      <svg viewBox="0 0 320 260" className="w-full h-full max-w-[380px] overflow-visible drop-shadow-2xl">
        <defs>
          {/* Realistic Glass Body */}
          <linearGradient id="glassWall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.38" />
            <stop offset="15%" stopColor="#FFFFFF" stopOpacity="0.10" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>

          {/* Rich Amber Tea Liquid */}
          <linearGradient id="amberTeaLiquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E69A3A" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#B85B14" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#6E2806" stopOpacity="0.98" />
          </linearGradient>

          {/* Pouring Tea Stream */}
          <linearGradient id="glassTeaStream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5C06B" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#D47A26" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#9A420C" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="teaTopSurface" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F7C97E" />
            <stop offset="60%" stopColor="#C86D1F" />
            <stop offset="100%" stopColor="#7C320A" />
          </radialGradient>
        </defs>

        {/* Table Reflection */}
        <ellipse cx="160" cy="232" rx="70" ry="10" fill="#000000" fillOpacity="0.45" />

        {/* Upper Tilted Glass Teapot / Carafe */}
        <motion.g
          animate={{ rotate: [-3, 2, -3], y: [0, -3, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '205px', originY: '62px' }}
        >
          <path
            d="M175 24 L245 36 C250 37, 252 43, 249 50 L236 96 C233 103, 227 106, 220 105 L155 92 Z"
            fill="url(#glassWall)"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Tea inside upper carafe */}
          <path
            d="M164 68 L234 82 L226 102 C224 105, 220 105, 215 104 L158 92 Z"
            fill="url(#amberTeaLiquid)"
          />
          {/* Carafe mouth */}
          <ellipse
            cx="165"
            cy="58"
            rx="14"
            ry="32"
            transform="rotate(11 165 58)"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
        </motion.g>

        {/* Continuous Amber Tea Stream */}
        <motion.path
          d="M156 84 C153 108, 152 132, 152 154"
          fill="none"
          stroke="url(#glassTeaStream)"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        {/* Animated Liquid Shimmer */}
        <motion.path
          d="M156 84 C153 108, 152 132, 152 154"
          fill="none"
          stroke="#FFE8B8"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="10 14"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 0.55, repeat: Infinity, ease: 'linear' }}
        />

        {/* Transparent Tall Glass Tumbler */}
        <g>
          {/* Back glass rim */}
          <ellipse
            cx="160"
            cy="126"
            rx="46"
            ry="10"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />

          {/* Amber Tea Liquid Inside Glass */}
          <path
            d="M118 152 L202 152 L195 218 C194 224, 184 228, 160 228 C136 228, 126 224, 125 218 Z"
            fill="url(#amberTeaLiquid)"
          />

          {/* Tea Surface & Live Ripples */}
          <ellipse cx="160" cy="152" rx="42" ry="8.5" fill="url(#teaTopSurface)" />
          <motion.ellipse
            cx="152"
            cy="152"
            rx="6"
            ry="1.5"
            fill="none"
            stroke="#FFE5B4"
            strokeWidth="1.4"
            animate={{ rx: [5, 32], ry: [1.2, 6.5], opacity: [0.9, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
          />

          {/* Glass Outer Wall */}
          <path
            d="M114 126 L206 126 L196 220 C195 227, 184 231, 160 231 C136 231, 125 227, 124 220 Z"
            fill="url(#glassWall)"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="1.8"
          />

          {/* Specular Glass Highlights */}
          <path
            d="M124 134 L132 216"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M193 136 L186 214"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Front Glass Rim */}
          <path
            d="M114 126 A46 10 0 0 0 206 126"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
        </g>

        {/* Rising Aromatic Steam */}
        {[140, 160, 180].map((x, idx) => (
          <motion.path
            key={x}
            d={`M${x} 138 Q${x - 6} 118 ${x + 4} 98 T${x - 3} 72`}
            fill="none"
            stroke="#FFF4E0"
            strokeOpacity="0.45"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ y: [0, -18], opacity: [0, 0.55, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              delay: idx * 0.65,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
