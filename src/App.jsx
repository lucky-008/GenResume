import React from 'react';

const App = () => {
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-zinc-50 py-10 flex justify-center font-sans selection:bg-zinc-200">
      {/* Print Button */}
      <button 
        onClick={handlePrint}
        className="fixed top-10 right-10 border-2 border-black text-black px-6 py-2 font-bold hover:bg-black hover:text-white transition-all no-print z-50 uppercase tracking-tighter text-xs"
      >
        Download PDF
      </button>

      {/* RESUME CANVAS */}
      <div id="resume" className="w-[210mm] min-h-[297mm] bg-white p-[20mm] shadow-xl border border-zinc-200">
        
        {/* HEADER SECTION */}
        <header className="border-b-4 border-black pb-6 mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase mb-2" contentEditable>
              LUCKY VERMA
            </h1>
            <p className="text-lg font-bold text-zinc-500 uppercase tracking-[0.2em]" contentEditable>
              Full Stack Developer & AI Engineer
            </p>
          </div>
          <div className="text-right text-[11px] font-bold uppercase tracking-widest space-y-1">
            <p contentEditable>Lucknow, UP [cite: 2]</p>
            <p contentEditable>8009496909 [cite: 1]</p>
            <p contentEditable className="underline">luckyverma14082004@gmail.com [cite: 2]</p>
          </div>
        </header>

        {/* SUMMARY / PROFILE */}
        <section className="mb-10">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 mb-4">Summary</h3>
          <p className="text-[13px] leading-relaxed text-zinc-700 italic" contentEditable>
            B.Tech CSE student at SRMCEM with a focus on Full Stack Development and LLM application engineering[cite: 7, 26, 31]. 
            Specialized in building RAG systems and scalable web platforms[cite: 31, 40].
          </p>
        </section>

        {/* SKILLS - GRID LAYOUT */}
        <section className="mb-10">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 mb-4">Core Expertise</h3>
          <div className="grid grid-cols-3 gap-y-4 text-[12px]">
            <div>
              <p className="font-bold uppercase mb-1">Languages</p>
              <p contentEditable>JavaScript (ES6+), TypeScript, C++ [cite: 14]</p>
            </div>
            <div>
              <p className="font-bold uppercase mb-1">Frontend</p>
              <p contentEditable>React.js, Next.js, Tailwind CSS [cite: 19]</p>
            </div>
            <div>
              <p className="font-bold uppercase mb-1">AI & Backend</p>
              <p contentEditable>LangChain, OpenAI, Node.js [cite: 20, 32]</p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE - TIMELINE STYLE */}
        <section className="mb-10">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 mb-6">Professional Experience</h3>
          
          <div className="mb-8">
            <div className="flex justify-between items-baseline mb-2">
              <h4 className="font-black text-base uppercase" contentEditable>Learn Trail (IBM) [cite: 25, 27]</h4>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest" contentEditable>June 2025 — July 2025 [cite: 28, 29]</span>
            </div>
            <p className="text-[12px] font-bold italic mb-3 underline decoration-1 underline-offset-4" contentEditable>
              LLM Bootcamp Trainee [cite: 26]
            </p>
            <ul className="text-[12px] text-zinc-600 space-y-2 list-disc ml-4 leading-relaxed">
              <li contentEditable>Engineered LLM-driven chatbots and resume analysis systems using LangChain and OpenAI APIs, achieving a 25% accuracy boost[cite: 32].</li>
              <li contentEditable>Built a RAG-based Summary Case Generator, increasing personalization efficiency by 35%[cite: 33].</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-2">
              <h4 className="font-black text-base uppercase" contentEditable>Data Science Bootcamp [cite: 34]</h4>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest" contentEditable>Sept 2024 [cite: 35]</span>
            </div>
            <p className="text-[12px] font-bold italic mb-3 underline decoration-1 underline-offset-4" contentEditable>
              Python for Data Science [cite: 36]
            </p>
            <p className="text-[12px] text-zinc-600 leading-relaxed italic" contentEditable>
              Focused on data cleaning, analysis, and visualization using Pandas and NumPy, boosting predictive accuracy by 20%[cite: 36, 37].
            </p>
          </div>
        </section>

        {/* PROJECTS & EDUCATION - TWO COLUMN BOTTOM SECTION */}
        <div className="grid grid-cols-2 gap-12">
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 mb-4">Education</h3>
            <div className="space-y-4">
              <div>
                <p className="font-black text-[13px] uppercase" contentEditable>SRMCEM, Lucknow [cite: 6]</p>
                <p className="text-[11px] font-bold text-zinc-500 italic" contentEditable>B.Tech in CSE (2022-2026) [cite: 7, 15, 16]</p>
                <p className="text-[11px] font-black mt-1" contentEditable>CGPA: 8.1 [cite: 16]</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 mb-4">Key Project</h3>
            <div>
              <p className="font-black text-[13px] uppercase" contentEditable>Interview Platform [cite: 40]</p>
              <p className="text-[10px] font-mono text-zinc-400 mb-2" contentEditable>Next.js | TypeScript | Convex [cite: 40, 42]</p>
              <p className="text-[11px] text-zinc-600 leading-relaxed italic" contentEditable>
                Built a platform for live DSA interviews with real-time code sync and video calling[cite: 42, 43].
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;