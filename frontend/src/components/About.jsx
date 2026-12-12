export default function About() {
  return (
    <section id="about" className="bg-sage-light scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-clay mb-2">About</p>
          <h2 className="font-display text-4xl mb-5">Small batch, on purpose.</h2>
          <p className="text-muted font-body leading-relaxed max-w-md">
            We roast in small batches twice a week, bake before sunrise, and
            keep the menu short so everything on it is good. No syrups with
            fourteen ingredients — just coffee, milk, and time.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4 font-mono text-center">
          <div className="bg-surface rounded-2xl py-6 border border-line">
            <p className="text-3xl font-display">6am</p>
            <p className="text-xs text-muted mt-1">first bake</p>
          </div>
          <div className="bg-surface rounded-2xl py-6 border border-line">
            <p className="text-3xl font-display">2x</p>
            <p className="text-xs text-muted mt-1">roasted weekly</p>
          </div>
          <div className="bg-surface rounded-2xl py-6 border border-line">
            <p className="text-3xl font-display">18h</p>
            <p className="text-xs text-muted mt-1">cold brew steep</p>
          </div>
        </div>
      </div>
    </section>
  )
}
