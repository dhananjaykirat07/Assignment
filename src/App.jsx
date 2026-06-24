
import React from 'react';
import { 
  Wrench, 
  Castle, 
  TrendingUp, 
  Users, 
  Cpu, 
  Lightbulb, 
  Settings, 
  BrainCircuit, 
  ArrowRight, 
  Radio, 
  Calendar, 
  Layers 
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1A1919] text-white font-roboto selection:bg-[#FF4C4C] selection:text-white relative overflow-hidden">
      
      {/* Background Ellipse 11 */}
      <div className="absolute w-[733px] h-[675px] left-[60%] top-[753px] bg-[rgba(95,47,47,0.32)] blur-glow rounded-full pointer-events-none" />
      
      {/* Background Ellipse 12 */}
      <div className="absolute w-[733px] h-[675px] -left-[200px] top-[946px] bg-[rgba(95,47,47,0.32)] blur-glow rounded-full pointer-events-none" />

      {/* --- NAVIGATION HEADER --- */}
      <header className="w-full max-w-[1440px] mx-auto h-[100px] px-12 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#FF4C4C] to-[#992E2E] rounded-lg flex items-center justify-center shadow-lg border border-[rgba(255,76,76,0.4)]">
            <Cpu className="w-6 h-6 text-white animate-pulse" />
          </div>
          <span className="font-orbitron font-black text-2xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            BOT<span className="text-[#FF4C4C]">LEAGUE</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-10 font-orbitron text-base font-medium tracking-wide">
          {['Events', 'Programs', 'Community', 'Ranks'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-gray-300 hover:text-[#FF4C4C] transition-colors duration-300 relative py-2 group text-[20px]"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF4C4C] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 rounded-lg border border-white text-white font-semibold tracking-wide text-sm hover:bg-white hover:text-[#1A1919] transition-all duration-300 transform hover:-translate-y-0.5 shadow-md">
            LOGIN
          </button>
          <button className="px-6 py-2.5 rounded-lg bg-[#FF4C4C] text-white font-semibold tracking-wide text-sm hover:bg-[#e03b3b] transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0px_4px_15px_rgba(255,76,76,0.4)]">
            REGISTER NOW
          </button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="w-full relative bg-[#000000] border-b border-zinc-800 overflow-hidden">
        <div className="absolute left-[363px] top-0 w-[110px] h-[5px] bg-[#FF4C4C]" />
        <div className="absolute inset-0 opacity-20 mix-blend-color-dodge bg-[radial-gradient(#ff4c4c_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-[1440px] mx-auto min-h-[621px] px-12 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 bg-[#1A1919] border border-zinc-700/60 rounded-md py-2 px-4 mb-8 max-w-fit shadow-inner">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4C4C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF4C4C]"></span>
              </span>
              <p className="text-xs font-semibold text-[#FF4C4C] tracking-wide uppercase flex items-center gap-1.5 font-orbitron">
                LIVE NOW <span className="text-zinc-500 font-sans">•</span> <span className="text-white normal-case font-roboto">Episode 14 Bengaluru Regionals</span>
              </p>
            </div>

            <h1 className="font-orbitron font-semibold text-4xl sm:text-6xl lg:text-[72px] leading-tight tracking-wide text-white mb-6">
              INDIA’S ULTIMATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4C4C] via-[#ff7676] to-white">
                ROBOTICS ARENA
              </span>
            </h1>
            
            <p className="text-xl sm:text-[28px] font-medium text-[#D9D9D9] max-w-[550px] leading-relaxed mb-10">
              Build. Compete. Rank. The National Ecosystem for Robotics Arena.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-3.5 bg-gradient-to-r from-[#FF4C4C] to-[#992E2E] hover:from-[#ff6262] hover:to-[#b33535] text-white font-medium text-lg rounded-md shadow-[0px_4px_10px_rgba(255,76,76,0.3)] transition-all duration-300 transform hover:-translate-y-0.5">
                CREATE ACCOUNT
              </button>
              <button className="px-8 py-3.5 border border-white text-white font-medium text-lg rounded-md bg-transparent hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-0.5">
                EXPLORE EVENTS
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="w-full h-[400px] rounded-xl relative overflow-hidden bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 flex items-center justify-center group shadow-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="absolute w-72 h-72 bg-[#FF4C4C]/10 rounded-full blur-3xl group-hover:bg-[#FF4C4C]/20 transition-all duration-700" />
              
              <div className="relative z-10 flex flex-col items-center text-center p-6">
                <div className="p-5 bg-zinc-800/80 rounded-full border border-zinc-700/50 shadow-xl mb-4 transform group-hover:scale-110 transition-transform duration-500">
                  <Cpu className="w-16 h-16 text-[#FF4C4C]" />
                </div>
                <p className="font-orbitron font-semibold text-xl tracking-wider text-white">ARENA METRICS INITIATED</p>
                <p className="text-xs text-zinc-500 tracking-widest mt-1 uppercase">Sys_ID // 756BF86.PNG</p>
              </div>
              
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#FF4C4C]" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-zinc-700" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-zinc-700" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#FF4C4C]" />
            </div>
          </div>
        </div>
      </main>

      {/* --- COMPETITIONS SECTION --- */}
      <section id="events" className="max-w-[1440px] mx-auto px-12 py-24 relative z-20">
        <h2 className="font-orbitron font-bold text-4xl sm:text-[50px] tracking-wide mb-16 text-white uppercase">
          COMPETITIONS & EVENTS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-orbitron text-xl font-medium text-[#FF4C4C] tracking-wider flex items-center gap-2 mb-2">
              <Radio className="w-5 h-5 animate-pulse" /> LIVE NOW
            </h3>
            
            <div className="bg-[#1E1E1E] border border-zinc-700/50 rounded-xl p-6 min-h-[480px] flex flex-col justify-between shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 px-3 py-1 bg-[#FF4C4C] font-medium text-xs rounded-bl-lg tracking-wide uppercase">
                ONGOING
              </div>
              
              <div>
                <h4 className="text-2xl font-medium text-white mb-1">Bengaluru Regionals</h4>
                <p className="text-zinc-500 text-sm tracking-wide">Tournament Cluster Alfa</p>
                
                <div className="mt-8 space-y-4 relative pl-4 border-l border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-8 bg-zinc-800/80 rounded border border-zinc-700 text-[11px] flex items-center justify-center font-mono text-zinc-400">Quarter_01</div>
                    <div className="w-4 h-[2px] bg-[#FF4C4C]" />
                    <div className="w-24 h-8 bg-[#FF4C4C]/20 rounded border border-[#FF4C4C]/60 text-[11px] flex items-center justify-center font-mono text-white">Semifinal_A</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-8 bg-zinc-800/80 rounded border border-zinc-700 text-[11px] flex items-center justify-center font-mono text-zinc-400">Quarter_02</div>
                    <div className="w-4 h-[2px] bg-zinc-700" />
                    <div className="w-24 h-8 bg-zinc-800/40 rounded border border-zinc-800 text-[11px] flex items-center justify-center font-mono text-zinc-600">Semifinal_B</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between">
                <span className="text-xs text-zinc-500 font-mono">POOL A // ROUND 4</span>
                <span className="text-xs text-[#FF4C4C] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  STREAM <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-orbitron text-xl font-medium text-white tracking-wider flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-zinc-400" /> UPCOMING
            </h3>

            <div className="bg-[#1E1E1E] border border-zinc-700/50 rounded-xl p-6 min-h-[230px] flex flex-col justify-between shadow-xl">
              <div>
                <h4 className="text-2xl font-medium text-white mb-3">Event in Mumbai</h4>
                <div className="grid grid-cols-3 gap-2 text-xs font-medium tracking-wide text-zinc-400">
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">DATE</span>
                    11/11/25
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">VENUE</span>
                    BKC Arena
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">CAT</span>
                    Lorem Tier
                  </div>
                </div>
              </div>
              <button className="w-full py-2.5 bg-[#FF4C4C] text-white rounded font-medium text-sm tracking-wider hover:bg-[#e03b3b] transition-all shadow-md mt-4">
                REGISTER
              </button>
            </div>

            <div className="bg-[#1E1E1E] border border-zinc-700/50 rounded-xl p-6 min-h-[230px] flex flex-col justify-between shadow-xl">
              <div>
                <h4 className="text-2xl font-medium text-white mb-3">Event in Delhi</h4>
                <div className="grid grid-cols-3 gap-2 text-xs font-medium tracking-wide text-zinc-400">
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">DATE</span>
                    11/11/25
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">VENUE</span>
                    Pragati Maidan
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase font-bold mb-0.5">CAT</span>
                    Lorem Tier
                  </div>
                </div>
              </div>
              <button className="w-full py-2.5 bg-[#FF4C4C] text-white rounded font-medium text-sm tracking-wider hover:bg-[#e03b3b] transition-all shadow-md mt-4">
                REGISTER
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-orbitron text-xl font-medium text-white tracking-wider flex items-center gap-2 mb-2">
              <Layers className="w-5 h-5 text-zinc-400" /> PAST RESULTS
            </h3>

            <div className="bg-[#1E1E1E] border border-zinc-700/50 rounded-xl p-6 min-h-[480px] flex flex-col justify-start gap-6 shadow-xl">
              {[1, 2, 3].map((index) => (
                <div key={index} className="border-b border-zinc-800 last:border-0 pb-5 last:pb-0 flex items-center justify-between group">
                  <div>
                    <h4 className="text-xl font-medium text-white group-hover:text-[#FF4C4C] transition-colors">Bengaluru Regionals</h4>
                    <p className="text-zinc-500 text-sm mt-0.5">Season Ledger V.{index}</p>
                  </div>
                  <div>
                    <span className="text-xs bg-zinc-800 text-zinc-300 font-mono px-2.5 py-1 rounded border border-zinc-700">
                      ARCHIVE
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- USER JOURNEY --- */}
      <section className="w-full bg-black border-y border-zinc-900 py-24 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-12 text-center relative z-10">
          <p className="text-sm font-bold tracking-widest text-[#FF4C4C] font-orbitron uppercase mb-3">USER JOURNEY</p>
          <h2 className="font-orbitron font-bold text-3xl sm:text-[45px] tracking-wide text-white uppercase mb-4">YOUR PATH TO THE LEAGUE</h2>
          <p className="text-zinc-500 max-w-xl mx-auto text-lg mb-16">From ideation to arena domination. Track your engineering trajectory step-by-step.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              { step: 'STEP 1', title: 'BUILD YOUR TEAM', desc: 'Form squads and build architecture.', icon: Wrench },
              { step: 'STEP 2', title: 'COMPETE ACROSS INDIA', desc: 'Enter authorized dynamic arenas.', icon: Castle },
              { step: 'STEP 3', title: 'EARN NATIONAL RANKING', desc: 'Scale up public telemetry leaderboard.', icon: TrendingUp },
              { step: 'STEP 4', title: 'JOIN THE LEAGUE', desc: 'Secure elite professional sponsorships.', icon: Users },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center group relative">
                <div className="w-[180px] h-[186px] bg-[#2D2D2D] rounded-xl flex items-center justify-center p-3 mb-6 shadow-xl relative transition-all duration-300 group-hover:scale-105">
                  <div className="w-full h-full bg-black/70 rounded-xl border-4 border-[#1101D4] flex items-center justify-center relative shadow-inner">
                    <item.icon className="w-14 h-14 text-white group-hover:text-[#FF4C4C] transition-colors duration-300" />
                  </div>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-[93px] left-[calc(50%+90px)] w-[calc(100%-180px)] h-[4px] bg-[#1101D4] z-0 pointer-events-none" />
                )}
                <span className="text-xs font-bold tracking-widest text-[#FF4C4C]/90 font-mono mb-2 block">{item.step}</span>
                <h4 className="text-lg font-bold tracking-wide text-white mb-2 max-w-[200px] font-orbitron min-h-[56px] flex items-center justify-center">{item.title}</h4>
                <p className="text-zinc-400 text-sm max-w-[220px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CATEGORIES --- */}
      <section id="ranks" className="max-w-[1440px] mx-auto px-12 py-24 relative z-30">
        <h2 className="font-orbitron font-bold text-4xl sm:text-[50px] tracking-widest mb-16 text-white uppercase">CATEGORIES</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/[0.04] border-2 border-[#FFC702] rounded-2xl p-6 flex flex-col justify-between min-h-[391px] transition-all duration-300 shadow-xl group hover:bg-white/[0.07]">
            <div>
              <div className="w-16 h-16 bg-[#FFC702]/10 rounded-xl flex items-center justify-center mb-6 border border-[#FFC702]/30">
                <Cpu className="w-8 h-8 text-[#FFC702]" />
              </div>
              <h3 className="font-orbitron font-bold text-2xl tracking-wider text-white mb-3">MINI MAKERS</h3>
              <p className="text-zinc-400 text-sm tracking-wide leading-relaxed">Where Creativity Meets Logic.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-[#FF4C4C] font-semibold tracking-wider group-hover:gap-3 transition-all text-sm mt-6 cursor-pointer">
              LEARN MORE <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <div className="bg-white/[0.04] border border-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[391px] transition-all duration-300 shadow-xl group hover:border-white/40 hover:bg-white/[0.07]">
            <div>
              <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 border border-zinc-700">
                <Lightbulb className="w-8 h-8 text-[#FFC702]" />
              </div>
              <h3 className="font-orbitron font-bold text-2xl tracking-wider text-white mb-3">JUNIOR INNOVATORS</h3>
              <p className="text-zinc-400 text-sm tracking-wide leading-relaxed">Engineering & Strategy Fundamentals.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-[#FF4C4C] font-semibold tracking-wider group-hover:gap-3 transition-all text-sm mt-6 cursor-pointer">
              LEARN MORE <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <div className="bg-white/[0.04] border border-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[391px] transition-all duration-300 shadow-xl group hover:border-white/40 hover:bg-white/[0.07]">
            <div>
              <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 border border-zinc-700">
                <Settings className="w-8 h-8 text-[#FFC702]" />
              </div>
              <h3 className="font-orbitron font-bold text-2xl tracking-wider text-white mb-3">YOUNG ENGINEERS</h3>
              <p className="text-zinc-400 text-sm tracking-wide leading-relaxed">Advanced Wireless & Autonomous Control.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-[#FF4C4C] font-semibold tracking-wider group-hover:gap-3 transition-all text-sm mt-6 cursor-pointer">
              LEARN MORE <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <div className="bg-white/[0.04] border border-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[391px] transition-all duration-300 shadow-xl group hover:border-white/40 hover:bg-white/[0.07]">
            <div>
              <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 border border-zinc-700">
                <BrainCircuit className="w-8 h-8 text-[#FFC702]" />
              </div>
              <h3 className="font-orbitron font-bold text-2xl tracking-wider text-white mb-3">ROBO MINDS</h3>
              <p className="text-zinc-400 text-sm tracking-wide leading-relaxed">Elite Professional Sports & Robotics.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-[#FF4C4C] font-semibold tracking-wider group-hover:gap-3 transition-all text-sm mt-6 cursor-pointer">
              LEARN MORE <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </section>

      {/* --- FOOTER COMPONENT --- */}
      <footer className="w-full bg-black border-t border-zinc-900 py-8 text-center text-xs text-zinc-600 font-mono">
        <p>© 2026 BOTLEAGUE ECOSYSTEM. ALL RIGHTS RESERVED MATRIX LOGIC INC.</p>
      </footer>

    </div>
  );
}
