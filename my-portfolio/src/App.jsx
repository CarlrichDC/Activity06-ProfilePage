import React from 'react'

const Navbar = () => (
  <nav className="fixed w-full z-50 top-0 bg-slate-950/80 backdrop-blur-xl border-b border-purple-500/10">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <span className="text-purple-500 font-black text-2xl tracking-tighter">CDLC<span className="text-white">.SYS</span></span>
      <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">
        <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
        <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
        <a href="#fun" className="bg-purple-600/10 border border-purple-500/50 px-4 py-2 rounded-full text-purple-400 hover:bg-purple-600 hover:text-white transition-all">Shadow Protocol</a>
      </div>
    </div>
  </nav>
)

const Hero = () => (
  <section id="home" className="relative pt-52 pb-32 px-6 overflow-hidden">
    {/* Decorative background glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full -z-10"></div>
    
    <div className="max-w-5xl mx-auto text-center">
      <div className="inline-block px-4 py-1.5 mb-6 border border-purple-500/30 rounded-full bg-purple-500/5">
        <span className="text-purple-400 font-mono text-[10px] uppercase tracking-[0.4em] font-bold">Access Granted: Level 2 Student</span>
      </div>
      <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter italic text-white drop-shadow-2xl">
        CARLRICH
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
        Specializing in <span className="text-white font-medium underline decoration-purple-500 underline-offset-4">Cybersecurity & Forensics</span> at Asia Pacific College. Defending the digital frontier, one line of code at a time.
      </p>
    </div>
  </section>
)

const Projects = () => {
  const projects = [
    { title: "Jester's Hat", tech: "PYTHON / AES-256", desc: "A military-grade secure file storage application with end-to-end encryption protocols." },
    { title: "Wi-Fi Risks", tech: "THREAT ANALYSIS", desc: "Security risk assessment of urban public Wi-Fi usage patterns in Metro Manila." },
    { title: "Mamasapano", tech: "DIGITAL FORENSICS", desc: "Case reconstruction using forensic event timelines and data visualization." }
  ]
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="group relative p-10 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-purple-500/50 transition-all duration-500 gengar-glow">
            <div className="h-1 w-12 bg-purple-600 mb-8 group-hover:w-full transition-all duration-500"></div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{p.tech}</span>
            <h4 className="text-3xl font-bold mt-3 mb-4 italic text-white">{p.title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed font-light">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main className="min-h-screen selection:bg-purple-500/40">
      <Navbar />
      <Hero />
      <Projects />
      
      {/* The "Gengar" Shadow Protocol Section */}
      <section id="fun" className="py-32 px-6">
        <div className="max-w-2xl mx-auto relative p-16 bg-gradient-to-br from-purple-900/20 to-transparent border border-purple-500/20 rounded-[4rem] text-center overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600/10 blur-[80px] rounded-full"></div>
          
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png" 
            alt="Gengar" 
            className="w-48 mx-auto drop-shadow-[0_0_40px_rgba(168,85,247,0.5)] animate-bounce mb-8"
            style={{ animationDuration: '4s' }}
          />
          <h3 className="text-2xl font-black text-purple-500 tracking-[0.3em] uppercase italic">Shadow Protocol</h3>
          <p className="text-slate-500 font-mono text-[10px] mt-4 uppercase tracking-[0.2em]">System Status: Ghost in the Shell</p>
        </div>
      </section>

      <footer className="py-16 text-center">
        <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.5em]">
          © 2026 Carlrich Dela Cruz | APC CS Midterm Project
        </p>
      </footer>
    </main>
  )
}