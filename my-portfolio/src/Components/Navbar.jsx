export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 bg-slate-950/90 backdrop-blur-md border-b border-purple-500/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="text-purple-500 font-black text-xl tracking-tighter">CDLC.SYS</span>
        <div className="space-x-8 hidden md:flex text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <a href="#home" className="hover:text-purple-400 transition">Home</a>
          <a href="#projects" className="hover:text-purple-400 transition">Projects</a>
          <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
          <a href="#fun" className="hover:text-purple-400 transition">Shadow</a>
        </div>
      </div>
    </nav>
  )
}