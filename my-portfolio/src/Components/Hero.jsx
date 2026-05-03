export default function Hero() {
  return (
    <section id="home" className="pt-40 pb-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-purple-500 font-mono mb-4 text-xs tracking-[0.5em] uppercase">Booting System...</h2>
        <h1 className="text-6xl md:text-9xl font-black mb-6 bg-gradient-to-b from-white to-slate-700 bg-clip-text text-transparent italic tracking-tighter leading-none">
          CARLRICH
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto font-light leading-relaxed">
          Cybersecurity & Forensics @ <span className="text-purple-400 font-medium">APC</span>. 
          Defending networks and hunting ghosts.
        </p>
      </div>
    </section>
  )
}