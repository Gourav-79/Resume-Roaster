import React, { useRef } from 'react';
import { RefreshCw, Download, AlertCircle } from 'lucide-react';
import RoastCard from '../components/RoastCard';

const Results = ({ roastData, onReset, persona }) => {
  const cardRef = useRef(null);

  const getPersonaHeader = () => {
    const headers = {
      uncle: "Uncle's Verdict 🧐",
      aunty: "Aunty's Verdict 💁‍♀️",
      genz: "Intern's Verdict 🧢",
      manager: "Manager's Verdict 💼"
    };
    return headers[persona] || "The Verdict 🧐";
  };

  return (
    <div className="min-h-screen py-20 px-4 flex flex-col items-center">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter text-white">
          {getPersonaHeader()}
        </h2>
        <p className="text-white/60 font-hindi text-xl">
          {persona === 'genz' ? 'No cap, it’s cooked... but there’s potential fr.' : "Main character energy with side character efforts, beta."}
        </p>
      </div>

      <div className="w-full max-w-4xl mb-12">
        <RoastCard roastData={roastData} cardRef={cardRef} />
      </div>

      <div className="flex flex-wrap justify-center gap-6 w-full max-w-2xl mb-12">
        <button 
          onClick={onReset}
          className="btn-primary flex-1 flex items-center justify-center gap-3 py-4 px-8 rounded-full font-bold transition-all text-xl"
        >
          <RefreshCw className="w-5 h-5" /> Roast Another Resume
        </button>
      </div>

      <div className="mt-16 w-full max-w-3xl glass-card p-1 text-center overflow-hidden opacity-80">
        <div className="p-8 border-2 border-dashed border-white/20 rounded-xl relative">
          <div className="absolute inset-0 bg-darkbg/40 backdrop-blur-[2px] flex items-center justify-center z-10">
            <div className="bg-gold text-black font-black px-4 py-2 rounded-lg rotate-[-5deg] shadow-xl">
              UPGRADE FOR ₹99 — COMING SOON
            </div>
          </div>
          <h3 className="text-xl font-bold uppercase mb-2 grayscale">Want Uncle to FIX your resume?</h3>
          <p className="text-sm text-white/40 grayscale">Professional optimization, keyword research, and 100% more hireability.</p>
        </div>
      </div>
    </div>
  );
};

export default Results;
