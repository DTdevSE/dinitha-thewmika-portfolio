export default function Footer() {
  return (
    <footer className="bg-slate-950 w-full py-16 border-t border-slate-800 mt-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex items-center gap-4">
          <span className="font-black text-primary-container font-display tracking-[0.2em] text-lg">
            DINITHA THEWMIKA // P U N K
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-10">
          {['CODE_REPO', 'LINKED_IN', 'TECH_BLOG'].map((link) => (
            <a 
              key={link}
              href="#" 
              className="text-slate-500 hover:text-primary transition-colors font-display text-xs tracking-widest uppercase"
            >
              {link}
            </a>
          ))}
        </div>
        
        <p className="text-slate-500 font-display text-[10px] tracking-widest uppercase">
          © 2026 All Rights Rserved
        </p>
      </div>
    </footer>
  );
}
