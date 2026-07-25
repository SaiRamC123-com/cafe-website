import { FiInstagram, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer id="visit" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl mb-3">Wren &amp; Ash</h3>
          <p className="text-sm text-muted font-body flex items-center gap-2 mb-4">
            <FiMapPin size={14} /> 12 Church Street, Mysuru, Karnataka
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center hover:bg-sage hover:border-sage hover:text-cream transition-colors"
            >
              <FiInstagram size={15} />
            </a>
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">Hours</p>
          <p className="text-sm font-body">Mon – Sun, 7:30am – 6:00pm</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">Contact</p>
          <p className="text-sm font-body flex items-center gap-2 mb-1">
            <FiMail size={14} /> hello@wrenandash.cafe
          </p>
          <p className="text-sm font-body flex items-center gap-2">
            <FiPhone size={14} /> +91 98765 43210
          </p>
        </div>
      </div>
      <div className="text-center text-xs text-muted font-mono pb-8">
        © {new Date().getFullYear()} Wren &amp; Ash Coffee House
      </div>
    </footer>
  )
}