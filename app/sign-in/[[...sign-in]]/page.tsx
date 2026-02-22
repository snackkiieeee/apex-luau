import { SignIn } from "@clerk/nextjs";
import { Code2, Zap, ShieldCheck, Terminal } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col lg:flex-row">
      
      {/* LEFT SIDE: Marketing & Description */}
      <div className="lg:w-1/2 flex flex-col justify-center px-12 lg:px-24 bg-gradient-to-br from-[#0A0F1E] to-[#111827]">
        <div className="flex items-center gap-3 mb-8">
          <Code2 className="text-emerald-400" size={48} />
          <h1 className="text-4xl font-bold text-emerald-400 tracking-tighter">
            APEX<span className="text-white">LUAU</span>
          </h1>
        </div>
        
        <h2 className="text-5xl font-extrabold text-white mb-6 leading-tight">
          The Future of <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Roblox Engineering.
          </span>
        </h2>
        
        <p className="text-slate-400 text-xl mb-10 max-w-md leading-relaxed">
          Supercharge your development workflow with AI-driven architecture and elite security auditing. Built for professional creators.
        </p>

        {/* Feature List */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-500/10 p-2 rounded-lg"><Zap className="text-emerald-400" size={24}/></div>
            <div>
              <h4 className="text-white font-bold">Apex Architect</h4>
              <p className="text-slate-500 text-sm">Generate strictly-typed, high-performance Luau modules in seconds.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-red-500/10 p-2 rounded-lg"><ShieldCheck className="text-red-400" size={24}/></div>
            <div>
              <h4 className="text-white font-bold">Security Auditor</h4>
              <p className="text-slate-500 text-sm">Identify backdoors, memory leaks, and vulnerabilities instantly.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-blue-500/10 p-2 rounded-lg"><Terminal className="text-blue-400" size={24}/></div>
            <div>
              <h4 className="text-white font-bold">Cloud History</h4>
              <p className="text-slate-500 text-sm">Save your generated scripts and access them from any device.</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: The Login Box */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 bg-[#0D1117] relative overflow-hidden">
        {/* Decorative subtle glow in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]"></div>
        
        <SignIn appearance={{
          elements: {
            card: 'bg-[#1E293B] border border-slate-700 shadow-2xl relative z-10',
            headerTitle: 'text-white',
            headerSubtitle: 'text-slate-400',
            formButtonPrimary: 'bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition-all',
            socialButtonsBlockButton: 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700',
            formFieldLabel: 'text-slate-300',
            formFieldInput: 'bg-slate-900 border-slate-700 text-white',
            footerActionText: 'text-slate-400',
            footerActionLink: 'text-emerald-400 hover:text-emerald-300'
          }
        }} />
      </div>
    </div>
  );
}