'use client';

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Code2, ShieldAlert, Cpu, Sparkles, RefreshCcw, 
  Copy, Check, History, ShieldCheck, ChevronRight, AlertCircle
} from 'lucide-react';
import Link from 'next/link';

// CONVEX & CLERK IMPORTS
import { useUser, UserButton } from "@clerk/nextjs"; // <-- Added UserButton here
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function AuditorPage() {
  const { user } = useUser();
  const [scriptInput, setScriptInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState('-- Paste a Luau script to scan for backdoors...');
  const [copied, setCopied] = useState(false);

  // CONVEX HOOKS
  const saveToDatabase = useMutation(api.scripts.saveScript);
  const history = useQuery(api.scripts.getMyScripts, user ? { userId: user.id } : "skip");

  const handleCopy = () => {
    if (!report || report.startsWith('--')) return;
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScan = async () => {
    if (!scriptInput || !user) return;
    setIsScanning(true);
    setReport('-- Accessing Apex Security Database...\n-- Analyzing Code Structure...');
    
    try {
      const response = await fetch('/api/auditor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script: scriptInput })
      });
      
      const data = await response.json();
      setReport(data.report);

      // SAVE SECURITY LOG TO DATABASE
      await saveToDatabase({
        userId: user.id,
        prompt: "Security Audit: " + scriptInput.substring(0, 30) + "...",
        code: data.report,
        type: "auditor"
      });

    } catch (error) {
      setReport('-- CONNECTION ERROR: The Auditor backend is currently unreachable.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <main className="h-screen bg-[#020617] text-slate-300 font-sans flex flex-col overflow-hidden">
      
      {/* Sleek Header */}
      <header className="h-16 flex justify-between items-center px-6 border-b border-slate-800/50 bg-[#020617] shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-red-500/10 p-1.5 rounded-lg">
            <ShieldAlert className="text-red-400" size={24} />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">
            APEX<span className="text-red-400">LUAU</span>
          </h1>
        </div>
        
        <nav className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-xl border border-slate-800/50">
          <Link href="/" className="px-4 py-1.5 rounded-lg text-slate-400 text-xs font-medium hover:text-white transition-all flex items-center gap-2">
            <Cpu size={14}/> Architect
          </Link>
          <button className="px-4 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-semibold flex items-center gap-2 shadow-sm">
            <ShieldAlert size={14}/> Auditor
          </button>
        </nav>

        {/* PRO BUTTON & PROFILE PICTURE WRAPPER */}
        <div className="flex items-center gap-4">
          <button className="px-5 py-2 rounded-full bg-red-500 text-white text-xs font-bold hover:scale-105 transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)]">
             <span className="flex items-center gap-2">
               <Sparkles size={14}/> Upgrade Pro
             </span>
          </button>

          {/* This adds your profile picture so you can sign out! */}
          <div className="h-8 w-8 rounded-full ring-2 ring-red-500/50 flex items-center justify-center overflow-hidden">
            <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Workspace Sidebar */}
        <aside className="w-72 border-r border-slate-800/50 bg-[#020617] flex flex-col shrink-0">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-500">
              <History size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Audit Logs</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1">
            {!history ? (
              <div className="space-y-2 px-1">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-slate-900/50 rounded-xl animate-pulse" />)}
              </div>
            ) : history.filter(item => item.type === "auditor").length === 0 ? (
              <div className="text-center py-12 px-6">
                <p className="text-[11px] text-slate-500 font-medium">No security logs found.</p>
              </div>
            ) : (
              history.filter(item => item.type === "auditor").map((item) => (
                <button
                  key={item._id}
                  onClick={() => { setReport(item.code); }}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-900 group transition-all border border-transparent hover:border-slate-800"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 truncate">
                      <ShieldCheck size={12} className="text-red-400 shrink-0" />
                      <span className="text-[11px] text-slate-300 font-semibold truncate group-hover:text-red-400 transition-colors">{item.prompt}</span>
                    </div>
                    <ChevronRight size={10} className="text-slate-700 opacity-0 group-hover:opacity-100" />
                  </div>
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
              <h2 className="text-4xl font-black text-white tracking-tighter mb-2 italic uppercase">
                Security <span className="text-red-400 not-italic">Auditor</span>
              </h2>
              <div className="h-1 w-12 bg-red-500 rounded-full"></div>
            </div>
            
            <div className="flex-1 flex flex-col gap-4">
              <div className="relative flex-1">
                <textarea 
                  value={scriptInput}
                  onChange={(e) => setScriptInput(e.target.value)}
                  placeholder="Paste Luau code here to audit..."
                  className="w-full h-full bg-[#0F172A] border border-slate-800 rounded-2xl p-5 text-sm text-slate-200 focus:outline-none focus:border-red-500/50 transition-all resize-none font-mono"
                />
              </div>

              <button 
                onClick={handleScan}
                disabled={isScanning || !scriptInput}
                className="w-full h-14 flex items-center justify-center gap-3 bg-red-500 text-white font-black rounded-2xl hover:bg-red-400 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 shadow-xl"
              >
                {isScanning ? <RefreshCcw className="animate-spin" size={20} /> : <AlertCircle size={18} />}
                {isScanning ? 'SCANNING...' : 'START SECURITY AUDIT'}
              </button>
            </div>
          </div>
          
          {/* Report Viewer */}
          <div className="flex-1 p-8 bg-[#020617]">
            <div className="h-full border border-slate-800 rounded-3xl overflow-hidden flex flex-col bg-[#0F172A] shadow-2xl">
              <div className="h-12 px-5 bg-slate-900/80 border-b border-slate-800/50 flex justify-between items-center shrink-0">
                <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest">vulnerability_report.log</span>

                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/50"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span className="text-[10px] font-bold uppercase">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              
              <div className="flex-1 p-8 font-mono text-sm overflow-y-auto text-slate-300 leading-relaxed whitespace-pre-wrap">
                {report}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}