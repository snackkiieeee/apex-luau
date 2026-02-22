'use client';

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Code2, ShieldAlert, Cpu, Sparkles, Loader2, 
  Copy, Check, History, FileCode, ChevronRight
} from 'lucide-react';
import Link from 'next/link';

// CONVEX & CLERK IMPORTS
import { useUser, UserButton } from "@clerk/nextjs"; // <-- Added UserButton here!
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function Home() {
  const { user } = useUser();
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState(`-- Apex Luau Architect initialized...\n-- Enter a system parameter below and click Initialize.\n\nlocal function initializeSystem()\n    print('Ready to build professional systems.')\n    task.wait(1)\nend\n\ninitializeSystem()`);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // CONVEX HOOKS
  const saveToDatabase = useMutation(api.scripts.saveScript);
  const history = useQuery(api.scripts.getMyScripts, user ? { userId: user.id } : "skip");

  const handleCopy = () => {
    if (!code || loading) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateCode = async () => {
    if (!prompt || !user) return;
    setLoading(true);
    
    try {
      const response = await fetch('/api/architect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      
      const data = await response.json();
      setCode(data.code);

      await saveToDatabase({
        userId: user.id,
        prompt: prompt,
        code: data.code,
        type: "architect"
      });

    } catch (error) {
      setCode('-- Connection error. The system failed to respond.');
    }
    
    setLoading(false);
  };

  return (
    <main className="h-screen bg-[#020617] text-slate-300 font-sans flex flex-col overflow-hidden">
      
      {/* Sleek Header */}
      <header className="h-16 flex justify-between items-center px-6 border-b border-slate-800/50 bg-[#020617] shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500/10 p-1.5 rounded-lg">
            <Code2 className="text-emerald-400" size={24} />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">
            APEX<span className="text-emerald-400">LUAU</span>
          </h1>
        </div>
        
        <nav className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-xl border border-slate-800/50">
          <button className="px-4 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold flex items-center gap-2 shadow-sm">
            <Cpu size={14}/> Architect
          </button>
          <Link href="/auditor" className="px-4 py-1.5 rounded-lg text-slate-400 text-xs font-medium hover:text-white transition-all flex items-center gap-2">
            <ShieldAlert size={14}/> Auditor
          </Link>
        </nav>

        {/* PRO BUTTON & PROFILE PICTURE WRAPPER */}
        <div className="flex items-center gap-4">
          <button className="group relative px-5 py-2 rounded-full overflow-hidden bg-emerald-500 text-slate-950 text-xs font-bold hover:scale-105 transition-all active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
             <span className="relative z-10 flex items-center gap-2">
               <Sparkles size={14}/> Pro Access
             </span>
          </button>
          
          {/* Your Profile Picture so you can sign out */}
          <div className="h-8 w-8 rounded-full ring-2 ring-emerald-500/50 flex items-center justify-center overflow-hidden">
            <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Modern Minimalist Sidebar */}
        <aside className="w-72 border-r border-slate-800/50 bg-[#020617] flex flex-col shrink-0">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-500">
              <History size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Workspace</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1 custom-scrollbar">
            {!history ? (
              <div className="space-y-2 px-1">
                {[1,2,3,4].map(i => <div key={i} className="h-12 bg-slate-900/50 rounded-xl animate-pulse" />)}
              </div>
            ) : history.filter(item => item.type === "architect").length === 0 ? (
              <div className="text-center py-12 px-6">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-3 border border-slate-800">
                  <FileCode size={20} className="text-slate-700" />
                </div>
                <p className="text-[11px] text-slate-500 font-medium">No scripts archived yet.</p>
              </div>
            ) : (
              history.filter(item => item.type === "architect").map((item) => (
                <button
                  key={item._id}
                  onClick={() => { setCode(item.code); setPrompt(item.prompt); }}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-900 group transition-all border border-transparent hover:border-slate-800"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 truncate">
                      <FileCode size={12} className="text-emerald-500 shrink-0" />
                      <span className="text-[11px] text-slate-300 font-semibold truncate group-hover:text-emerald-400 transition-colors">{item.prompt}</span>
                    </div>
                    <ChevronRight size={10} className="text-slate-700 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </div>
                  <span className="text-[9px] text-slate-600 font-medium ml-5 italic">
                    {new Date(item._creationTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Main Interface Workspace */}
        <div className="flex-1 bg-[#020617] flex overflow-hidden">
          
          {/* Input Panel */}
          <div className="w-[450px] flex flex-col p-8 border-r border-slate-800/30">
            <div className="mb-8">
              <h2 className="text-4xl font-black text-white tracking-tighter mb-2 italic">
                SYSTEM <span className="text-emerald-400 not-italic">ARCHITECT</span>
              </h2>
              <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
            </div>
            
            <div className="flex-1 flex flex-col gap-4">
              <div className="relative flex-1">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your system (e.g. A modular inventory core...)"
                  className="w-full h-full bg-[#0F172A] border border-slate-800 rounded-2xl p-5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all resize-none placeholder:text-slate-600 font-mono shadow-inner"
                />
              </div>

              <button 
                onClick={generateCode}
                disabled={loading || !prompt}
                className="w-full h-14 flex items-center justify-center gap-3 bg-white text-slate-950 font-black rounded-2xl hover:bg-emerald-400 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 disabled:grayscale disabled:hover:scale-100 shadow-xl"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={18} />}
                {loading ? 'CALCULATING...' : 'INITIALIZE BUILD'}
              </button>
            </div>
          </div>
          
          {/* Code Viewer Panel */}
          <div className="flex-1 p-8 bg-[#020617]">
            <div className="h-full border border-slate-800 rounded-3xl overflow-hidden flex flex-col bg-[#0F172A] shadow-2xl">
              <div className="h-12 px-5 bg-slate-900/80 border-b border-slate-800/50 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-2">source_output.lua</span>
                </div>

                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/50 transition-all active:scale-90"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span className="text-[10px] font-bold uppercase">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              
              <div className="flex-1">
                <Editor
                  height="100%"
                  language="lua"
                  theme="vs-dark"
                  value={code}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: 'JetBrains Mono, monospace',
                    padding: { top: 24, bottom: 24 },
                    readOnly: true,
                    backgroundColor: '#0F172A',
                    lineHeight: 1.6,
                    fontLigatures: true,
                    renderLineHighlight: "none"
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}