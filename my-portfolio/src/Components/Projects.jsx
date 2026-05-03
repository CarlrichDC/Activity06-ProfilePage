export default function Projects() {
  const projects = [
    { title: "Jester's Hat", tech: "Python / AES", desc: "Secure file storage application using AES encryption." },
    { title: "Wi-Fi Risks", tech: "Analysis", desc: "Vulnerability assessment of urban public Wi-Fi in the PH." },
    { title: "Mamasapano", tech: "Forensics", desc: "Digital reconstruction of historical forensic events." }
  ]

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="group p-8 bg-slate-900/30 border border-slate-800 rounded-3xl hover:border-purple-500/40 transition-all glow-purple">
            <span className="text-[10px] font-mono text-purple-500 uppercase tracking-widest">{p.tech}</span>
            <h4 className="text-2xl font-bold mt-2 mb-4 italic">{p.title}</h4>
            <p className="text-slate-500 text-xs leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}