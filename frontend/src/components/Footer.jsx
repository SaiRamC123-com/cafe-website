export default function Footer() {
  return (
    <footer id="visit" className="scroll-mt-20 border-t border-line bg-ivory/50">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl text-ink mb-3">
            Velvet <span className="text-gold-dark">&amp;</span> Bean
          </h3>
          <p className="text-sm text-muted font-body leading-relaxed">
            Artisanal coffee, traditional brews, botanical infusions, and handcrafted cold refreshers.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-3">Hours</p>
          <p className="text-sm font-body text-ink">Monday – Sunday</p>
          <p className="text-sm font-body text-muted">7:30 AM – 6:00 PM</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-3">Contact</p>
          <p className="text-sm font-body text-ink">hello@velvetandbean.cafe</p>
          <p className="text-sm font-body text-muted">+91 98765 43210</p>
        </div>
      </div>
      <div className="text-center text-xs text-muted font-mono pb-8 flex items-center justify-center gap-4">
        <span>© {new Date().getFullYear()} Velvet &amp; Bean Café. All rights reserved.</span>
        <a href="/owner/login" className="underline hover:text-ink">Owner Portal</a>
      </div>
    </footer>
  )
}
