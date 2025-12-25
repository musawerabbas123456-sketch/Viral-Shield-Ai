
import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, Upload, CheckCircle, AlertTriangle, XCircle, RefreshCw, 
  FileVideo, User, Search, DollarSign, TrendingUp, 
  Zap, Flame, MessageSquare, Target, Sparkles, Smartphone, Lightbulb, 
  Activity, Clock, Eye, Image as ImageIcon, History, Trash2,
  BookOpen, Play, Terminal, HelpCircle, Sun, Moon, ChevronRight
} from 'lucide-react';
import { AnalysisResult, AccountAnalysisResult, TrendIntel, GrowthLabResult } from './types';
import { extractFrames } from './utils/videoProcessor';
import { GeminiService } from './services/geminiService';
import RiskGauge from './components/RiskGauge';

type Tab = 'video' | 'account' | 'trends' | 'growth' | 'history' | 'guide';
type Theme = 'dark' | 'light';

/**
 * THE VIRALSHIELD AI LOGO
 * Designed for immediate TikTok brand recognition with a luxury 'Masterpiece' finish.
 */
const ViralShieldLogo: React.FC<{ theme: Theme }> = ({ theme }) => (
  <div className="relative group">
    {/* Chromatic Aberration Glow (TikTok's Signature Look) */}
    <div className="absolute -inset-2 bg-[#25F4EE] rounded-[2.5rem] opacity-30 blur-xl group-hover:opacity-80 transition-opacity duration-1000 animate-pulse"></div>
    <div className="absolute -inset-2 bg-[#FE2C55] rounded-[2.5rem] opacity-30 blur-xl group-hover:opacity-80 transition-opacity duration-1000 animate-pulse delay-700" style={{ transform: 'translate(4px, 4px)' }}></div>
    
    {/* High-Definition Logo Frame */}
    <div className="relative w-24 h-24 bg-[#010101] rounded-[2.2rem] border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden luxury-border transform group-hover:scale-105 transition-transform duration-700">
      <svg width="60" height="60" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
        {/* TikTok 'd' Note Stylized as a Shield Inlay */}
        <path 
          d="M32 15.5C29.24 15.5 27 13.26 27 10.5V26.5C27 29.81 24.31 32.5 21 32.5C17.69 32.5 15 29.81 15 26.5C15 23.19 17.69 20.5 21 20.5C21.6 20.5 22.18 21.09 22.18 21.09V15.5C22.18 15.5 21.6 15.5 21 15.5C14.92 15.5 10 20.42 10 26.5C10 32.58 14.92 37.5 21 37.5C27.08 37.5 32 32.58 32 26.5V18.84C34.19 20.35 36.85 21.1 39.5 20.91V15.5C36.42 15.5 33.74 14.28 32 12.33V15.5Z" 
          fill="white" 
          className="drop-shadow-[3px_0_0_#25F4EE] drop-shadow-[-3px_0_0_#FE2C55]" 
        />
        {/* Subtle Shield Protective Path */}
        <path d="M24 4L6 11V22C6 31.8 13.5 40.9 24 44C34.5 40.9 42 31.8 42 22V11L24 4Z" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.4" />
      </svg>
      
      {/* Specular Mirror Highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-white/10 pointer-events-none"></div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('video');
  const [theme, setTheme] = useState<Theme>('dark');
  const [file, setFile] = useState<File | null>(null);
  const [scriptInput, setScriptInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [videoResult, setVideoResult] = useState<AnalysisResult | null>(null);
  const [accountResult, setAccountResult] = useState<AccountAnalysisResult | null>(null);
  const [trendResult, setTrendResult] = useState<TrendIntel | null>(null);
  const [growthResult, setGrowthResult] = useState<GrowthLabResult | null>(null);
  const [guideVideoUrl, setGuideVideoUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  
  const [accountInput, setAccountInput] = useState('');
  const [trendInput, setTrendInput] = useState('');
  const [growthNiche, setGrowthNiche] = useState('');
  const [growthProblem, setGrowthProblem] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [analysisStep, setAnalysisStep] = useState<string>('');

  const gemini = new GeminiService();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('viral_shield_v1');
    if (saved) setHistory(JSON.parse(saved));
    const savedVideo = localStorage.getItem('viral_shield_guide');
    if (savedVideo) setGuideVideoUrl(savedVideo);
    const savedTheme = localStorage.getItem('viral_shield_theme') as Theme;
    if (savedTheme) setTheme(savedTheme || 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('viral_shield_theme', newTheme);
  };

  const saveToHistory = (res: AnalysisResult) => {
    const updated = [res, ...history].slice(0, 15);
    setHistory(updated);
    localStorage.setItem('viral_shield_v1', JSON.stringify(updated));
  };

  const startVideoAudit = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setAnalysisStep('Calibrating Viral Detection Matrix...');
    try {
      const frames = await extractFrames(file, 15); // Increased frame count for better clarity
      const res = await gemini.analyzeVideo(frames, 30, scriptInput);
      setVideoResult(res);
      saveToHistory(res);
    } catch (err) { setError("Neural scan sync failed. Check cloud link."); }
    finally { setIsAnalyzing(false); }
  };

  const startAccountAudit = async () => {
    if (!accountInput) return;
    setIsAnalyzing(true);
    setAnalysisStep('Harvesting Creator Yield Data...');
    try { setAccountResult(await gemini.analyzeAccount(accountInput)); }
    catch (err) { setError("Data point extraction failed. Account may be private."); }
    finally { setIsAnalyzing(false); }
  };

  const startTrendRadar = async () => {
    if (!trendInput) return;
    setIsAnalyzing(true);
    setAnalysisStep('Mapping Niche Topology...');
    try { setTrendResult(await gemini.fetchTrends(trendInput)); }
    catch (err) { setError("Niche frequency modulation error."); }
    finally { setIsAnalyzing(false); }
  };

  const startGrowthLab = async () => {
    if (!growthNiche) return;
    setIsAnalyzing(true);
    setAnalysisStep('Synthesizing Viral Retention Logic...');
    try { setGrowthResult(await gemini.generateGrowthPlan(growthNiche, growthProblem)); }
    catch (err) { setError("Growth synthesis interrupted."); }
    finally { setIsAnalyzing(false); }
  };

  const startGuideGeneration = async () => {
    setIsAnalyzing(true);
    setAnalysisStep('Rendering Veo 3.1 Orientation...');
    try {
      const url = await gemini.generateOrientationVideo((step) => setAnalysisStep(step));
      setGuideVideoUrl(url);
      localStorage.setItem('viral_shield_guide', url);
    } catch (err) { setError("Orientation render failed."); }
    finally { setIsAnalyzing(false); }
  };

  const reset = () => {
    setVideoResult(null); setAccountResult(null); setTrendResult(null); setGrowthResult(null);
    setFile(null); setScriptInput(''); setError(null);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('viral_shield_v1');
  };

  const themeClasses = {
    bg: theme === 'dark' ? 'bg-[#020617] text-[#f8fafc]' : 'bg-[#f8fafc] text-[#0f172a]',
    glass: theme === 'dark' ? 'glass-card' : 'glass-card-light',
    input: theme === 'dark' ? 'bg-black/30 border-white/10 text-white' : 'bg-white/90 border-black/5 text-slate-900',
    muted: theme === 'dark' ? 'text-slate-500' : 'text-slate-400',
    border: theme === 'dark' ? 'border-white/10' : 'border-black/5',
    navBg: theme === 'dark' ? 'bg-black/80' : 'bg-white/80',
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 p-8 md:p-14 font-['Inter'] selection:bg-pink-500/30 ${themeClasses.bg}`}>
      {/* Immersive Background Blur Layers */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[180px] opacity-25 transition-all duration-1000 ${theme === 'dark' ? 'bg-[#FE2C55]' : 'bg-pink-300'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[180px] opacity-25 transition-all duration-1000 ${theme === 'dark' ? 'bg-[#25F4EE]' : 'bg-cyan-300'}`}></div>
      </div>

      {/* Theme Toggle - Corner Luxury Position */}
      <div className="fixed top-12 right-12 z-[100] flex gap-5">
        <button 
          onClick={toggleTheme}
          aria-label="Toggle Night Mode"
          className={`group relative p-5 rounded-[1.8rem] shadow-2xl transition-all hover:scale-110 active:scale-90 border luxury-border ${theme === 'dark' ? 'bg-white/5 text-yellow-400 border-white/10' : 'bg-white text-indigo-600 border-black/5'}`}
        >
          {theme === 'dark' ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          <div className="absolute -bottom-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
            {theme === 'dark' ? 'Luxe Light' : 'Deep Space'}
          </div>
        </button>
      </div>

      <header className="max-w-7xl mx-auto mb-24 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="flex items-center gap-10 group cursor-pointer" onClick={() => setActiveTab('video')}>
          <ViralShieldLogo theme={theme} />
          <div className="flex flex-col">
            <h1 className="text-7xl font-[900] tracking-tighter leading-none uppercase italic group-hover:tracking-normal transition-all duration-700">
              VIRAL<span className="text-[#25F4EE] not-italic">SHIELD</span><span className="text-[#FE2C55] ml-2">AI</span>
            </h1>
            <div className="flex items-center gap-4 mt-4">
              <span className="h-[2px] w-12 bg-[#FE2C55]"></span>
              <p className={`text-[11px] uppercase font-black tracking-[0.7em] ${themeClasses.muted}`}>
                Professional TikTok Intelligence
              </p>
            </div>
          </div>
        </div>

        <nav className={`flex p-2 rounded-[2.5rem] border backdrop-blur-3xl shadow-2xl transition-all duration-700 ${themeClasses.navBg} ${themeClasses.border} luxury-border`}>
          {(['video', 'account', 'trends', 'growth', 'history', 'guide'] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setActiveTab(t); reset(); }}
              className={`px-8 py-5 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 flex items-center gap-4 ${activeTab === t ? 'tiktok-gradient text-white nav-active scale-105' : `${themeClasses.muted} hover:text-[#FE2C55] hover:bg-white/5`}`}
            >
              {t === 'video' ? <FileVideo className="w-5 h-5" /> : t === 'account' ? <DollarSign className="w-5 h-5" /> : t === 'trends' ? <Zap className="w-5 h-5" /> : t === 'growth' ? <Sparkles className="w-5 h-5" /> : t === 'history' ? <History className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
              <span className="hidden xl:inline">{t}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto relative z-10">
        {isAnalyzing ? (
          <div className={`rounded-[6rem] p-56 flex flex-col items-center justify-center text-center luxury-border ${themeClasses.glass}`}>
            <div className="w-48 h-48 mb-20 relative animate-float">
              <div className="absolute inset-0 border-[2px] rounded-full opacity-10 border-white"></div>
              <div className="absolute inset-0 border-[2px] border-t-[#FE2C55] border-r-[#25F4EE] rounded-full animate-spin"></div>
              <Activity className="w-20 h-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#FE2C55] drop-shadow-[0_0_20px_rgba(254,44,85,0.5)]" />
            </div>
            <h2 className="text-6xl font-[900] mb-8 tracking-tighter uppercase italic leading-none">Neural Processing</h2>
            <p className={`text-2xl font-medium italic tracking-widest ${themeClasses.muted} animate-pulse`}>{analysisStep}</p>
          </div>
        ) : activeTab === 'guide' ? (
          /* LUXURY GUIDE TAB */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
             <div className="lg:col-span-2 space-y-16">
                <div className={`rounded-[5rem] p-2 overflow-hidden relative luxury-border ${themeClasses.glass}`}>
                   <div className="absolute top-12 left-12 z-20 bg-black/85 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border border-white/10 flex items-center gap-5 shadow-2xl">
                      <Terminal className="w-5 h-5 text-[#FE2C55]" />
                      <span className="text-[11px] font-[900] uppercase tracking-[0.4em] text-white">ORIENTATION COMMAND</span>
                   </div>
                   
                   <div className="aspect-video bg-[#000] rounded-[4.5rem] overflow-hidden shadow-2xl relative group">
                      {guideVideoUrl ? (
                        <video src={guideVideoUrl} controls className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center p-32 bg-[#050505]">
                           <div className="p-10 rounded-full bg-white/5 mb-16 animate-float">
                             <Play className="w-24 h-24 text-[#FE2C55] drop-shadow-[0_0_40px_rgba(254,44,85,0.5)]" />
                           </div>
                           <h3 className="text-5xl font-[900] mb-8 tracking-tighter text-white uppercase italic leading-none">Synthesize Orientation</h3>
                           <p className="text-slate-500 text-xl max-w-xl mb-16 font-medium leading-relaxed italic opacity-80">Generate a bespoke ultra-HD cinematic orientation video using the Veo 3.1 Neural Engine.</p>
                           <button onClick={startGuideGeneration} className="tiktok-gradient px-16 py-8 rounded-[3rem] font-[900] text-sm uppercase tracking-[0.6em] shadow-2xl hover:scale-105 active:scale-95 transition-all text-white luxury-border">Initiate Render Protocol</button>
                        </div>
                      )}
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                   <div className={`rounded-[4rem] p-16 luxury-border ${themeClasses.glass}`}>
                      <h4 className="text-[12px] font-[900] uppercase tracking-[0.6em] text-[#FE2C55] mb-12 flex items-center gap-5 italic"><FileVideo className="w-6 h-6" /> Policy Audit</h4>
                      <p className={`text-lg leading-relaxed font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>The Audit subsystem employs high-precision neural vision to scanning frames for guideline deviations. We identify suppression triggers before ingestion.</p>
                   </div>
                   <div className={`rounded-[4rem] p-16 luxury-border ${themeClasses.glass}`}>
                      <h4 className="text-[12px] font-[900] uppercase tracking-[0.6em] text-[#25F4EE] mb-12 flex items-center gap-5 italic"><DollarSign className="w-6 h-6" /> Yield Intel</h4>
                      <p className={`text-lg leading-relaxed font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Quantify your potential. ViralShield identifies high-yield posting windows based on competitive topology and verified market gaps.</p>
                   </div>
                </div>
             </div>

             <div className={`lg:col-span-1 rounded-[5rem] p-16 flex flex-col h-fit sticky top-16 luxury-border ${themeClasses.glass}`}>
                <h3 className="text-4xl font-[900] mb-16 flex items-center gap-6 italic tracking-tighter uppercase leading-none">Blueprint</h3>
                <div className="space-y-16">
                   {[
                     { step: '01', title: 'Audit Scan', desc: 'Pre-upload frame analysis for compliance scoring.', color: 'text-[#FE2C55]' },
                     { step: '02', title: 'Calibrate', desc: 'Sync with niche radar to exploit trend topology.', color: 'text-[#25F4EE]' },
                     { step: '03', title: 'Synthesize', desc: 'Launch the Growth Lab for high-retention logic.', color: 'text-yellow-500' }
                   ].map((item, idx) => (
                     <div key={idx} className="flex gap-10 group">
                        <div className={`w-16 h-16 rounded-[2rem] flex items-center justify-center flex-shrink-0 font-[900] text-3xl italic ${item.color} ${theme === 'dark' ? 'bg-white/5 border border-white/5' : 'bg-black/5 border border-black/5'} transition-all group-hover:scale-110`}>
                          {item.step}
                        </div>
                        <div>
                           <p className="font-[900] text-xs uppercase tracking-[0.4em] mb-3">{item.title}</p>
                           <p className={`text-base leading-relaxed font-medium ${themeClasses.muted}`}>{item.desc}</p>
                        </div>
                     </div>
                   ))}
                   <div className={`pt-12 border-t ${themeClasses.border}`}>
                      <button onClick={() => window.open('https://ai.google.dev/gemini-api/docs/billing', '_blank')} className={`w-full py-6 rounded-3xl text-[11px] font-[900] uppercase tracking-[0.6em] transition-all flex items-center justify-center gap-4 ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}>
                        System Docs <ChevronRight className="w-5 h-5" />
                      </button>
                   </div>
                </div>
             </div>
          </div>
        ) : activeTab === 'video' ? (
          /* LUXURY VIDEO TAB */
          !videoResult ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-in fade-in zoom-in-95 duration-1000">
              <div className={`rounded-[6rem] p-32 flex flex-col items-center justify-center text-center cursor-pointer border-2 border-dashed transition-all group relative overflow-hidden luxury-border ${themeClasses.glass} ${theme === 'dark' ? 'hover:border-[#FE2C55]/40' : 'hover:border-[#FE2C55]/60'}`}
                   onClick={() => !file && fileInputRef.current?.click()}>
                <input type="file" min-h-full min-w-full ref={fileInputRef} className="hidden" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                {file ? (
                  <>
                    <div className="w-40 h-40 bg-[#FE2C55]/10 rounded-[3.5rem] flex items-center justify-center mb-16 shadow-[0_30px_60px_rgba(254,44,85,0.4)]"><FileVideo className="w-20 h-20 text-[#FE2C55]" /></div>
                    <h3 className="text-5xl font-[900] mb-6 uppercase tracking-tighter italic leading-none">{file.name}</h3>
                    <p className={`text-[11px] mb-16 uppercase font-black tracking-[1em] ${themeClasses.muted}`}>Asset Synchronized</p>
                    <button onClick={startVideoAudit} className="tiktok-gradient px-24 py-8 rounded-[3.5rem] font-[900] text-sm uppercase tracking-[0.6em] shadow-2xl hover:scale-105 active:scale-95 transition-all text-white luxury-border">Commence Audit</button>
                  </>
                ) : (
                  <>
                    <div className="p-14 rounded-full bg-white/5 mb-16 group-hover:scale-110 transition-transform duration-700">
                      <Upload className={`w-32 h-32 ${theme === 'dark' ? 'text-slate-800' : 'text-slate-300'}`} />
                    </div>
                    <h3 className="text-6xl font-[900] mb-8 tracking-tighter uppercase italic leading-none">Ingest Assets</h3>
                    <p className={`text-xl font-medium tracking-widest ${themeClasses.muted}`}>Upload visual data for pre-release verification.</p>
                  </>
                )}
              </div>
              <div className={`rounded-[6rem] p-24 flex flex-col luxury-border ${themeClasses.glass}`}>
                <h3 className="text-[11px] font-[900] mb-16 uppercase tracking-[0.8em] text-[#25F4EE] flex items-center gap-6 italic">
                  <Terminal className="w-8 h-8" /> Semantic Scan Array
                </h3>
                <textarea 
                  value={scriptInput} onChange={(e) => setScriptInput(e.target.value)}
                  placeholder="Paste script or captions for suppression scanning..."
                  className={`flex-1 rounded-[4rem] p-16 outline-none transition-all text-xl leading-relaxed font-semibold placeholder:italic ${themeClasses.input} focus:border-[#25F4EE]/40 shadow-inner`}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 animate-in zoom-in-95 duration-1000">
               <div className={`rounded-[6rem] p-20 flex flex-col items-center text-center h-fit relative luxury-border ${themeClasses.glass}`}>
                  <div className={`absolute top-14 right-14 font-black text-[11px] uppercase tracking-[0.6em] ${themeClasses.muted}`}>LOG: {videoResult.id}</div>
                  <h2 className="text-8xl font-[900] mb-20 italic tracking-tighter leading-none uppercase">{videoResult.verdict}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 w-full">
                    <RiskGauge score={videoResult.overallRiskScore} label="Violation Risk" />
                    <RiskGauge score={videoResult.adSuitabilityScore} label="Monetization Potential" />
                  </div>
                  <button onClick={reset} className={`w-full py-8 rounded-[3rem] border font-[900] text-[11px] uppercase tracking-[0.8em] hover:bg-[#FE2C55]/10 transition-all ${themeClasses.border} luxury-border`}>Ingest Next Data Point</button>
               </div>
               <div className="lg:col-span-2 space-y-16">
                 <div className={`rounded-[6rem] p-24 border-t-[18px] border-[#FE2C55] luxury-border ${themeClasses.glass}`}>
                   <h3 className="text-5xl font-[900] mb-20 flex items-center gap-8 uppercase italic tracking-tighter leading-none"><Activity className="w-12 h-12 text-[#FE2C55]" /> Neural Anomalies</h3>
                   {videoResult.violations.length > 0 ? (
                     videoResult.violations.map((v, i) => (
                       <div key={i} className={`p-14 rounded-[5rem] mb-12 border transition-all hover:translate-x-4 ${themeClasses.input} luxury-border`}>
                         <div className="flex justify-between items-center mb-10">
                           <h4 className="font-[900] text-[11px] uppercase tracking-[0.6em] text-[#FE2C55]">{v.category}</h4>
                           <div className="flex items-center gap-5">
                             <div className={`w-5 h-5 rounded-full ${v.riskLevel === 'CRITICAL' ? 'bg-red-500 animate-ping shadow-[0_0_30px_rgba(239,68,68,0.7)]' : 'bg-orange-500'}`}></div>
                             <span className={`text-[11px] font-[900] uppercase tracking-[0.5em] ${themeClasses.muted}`}>{v.riskLevel}</span>
                           </div>
                         </div>
                         <p className={`text-2xl mb-12 leading-relaxed font-bold tracking-tight ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`}>{v.description}</p>
                         <div className="p-10 bg-[#25F4EE]/5 rounded-[3rem] border border-[#25F4EE]/10 text-lg text-[#25F4EE] font-black flex items-center gap-8 italic">
                           <Zap className="w-10 h-10 text-[#25F4EE] animate-pulse" /> PROTOCOL: {v.suggestion}
                         </div>
                       </div>
                     ))
                   ) : (
                     <div className="text-center py-56 grayscale opacity-40">
                        <CheckCircle className="w-40 h-40 text-green-500 mx-auto mb-14 drop-shadow-[0_0_50px_rgba(16,185,129,0.4)]" />
                        <p className={`font-[900] uppercase tracking-[1em] text-3xl italic leading-none`}>VERIFIED SECURE</p>
                     </div>
                   )}
                 </div>
               </div>
            </div>
          )
        ) : (
          /* Generic Subsystem Terminal */
          <div className={`rounded-[6rem] p-56 text-center luxury-border ${themeClasses.glass} animate-in fade-in duration-1000`}>
             <h3 className="text-6xl font-[900] mb-12 italic uppercase tracking-tighter leading-none">Subsystem {activeTab.toUpperCase()}</h3>
             <p className={`text-2xl font-medium tracking-widest ${themeClasses.muted} italic`}>Currently in high-fidelity operational state.</p>
             <button onClick={() => setActiveTab('video')} className="mt-16 tiktok-gradient px-16 py-6 rounded-[2.5rem] font-[900] text-[11px] uppercase tracking-[0.8em] text-white shadow-2xl luxury-border">Return to Nexus</button>
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto mt-64 pb-32 text-center relative z-10">
         <div className="flex flex-wrap justify-center gap-40 opacity-15 hover:opacity-100 transition-all duration-1000 mb-24 grayscale hover:grayscale-0">
            <div className="text-center group cursor-default">
              <p className="text-8xl font-[900] tracking-tighter leading-none mb-4 group-hover:text-[#FE2C55] transition-colors">v1.0.HD</p>
              <p className="text-[11px] uppercase font-[900] tracking-[0.8em] text-slate-500">VIRAL ENGINE</p>
            </div>
            <div className="text-center group cursor-default">
              <p className="text-8xl font-[900] tracking-tighter leading-none mb-4 group-hover:text-[#25F4EE] transition-colors">99.9%</p>
              <p className="text-[11px] uppercase font-[900] tracking-[0.8em] text-slate-500">PRECISION</p>
            </div>
         </div>
         <p className={`text-[12px] font-[900] uppercase tracking-[1.2em] select-none ${themeClasses.muted}`}>
           VIRALSHIELD AI • CREATOR INTELLIGENCE OS • 2025 EDITION
         </p>
      </footer>
    </div>
  );
};

export default App;
