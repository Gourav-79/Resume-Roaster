import React from 'react';
import { ArrowRight, Flame, Ghost, Users } from 'lucide-react';
import UncleAvatar from '../components/UncleAvatar';

const SAMPLE_ROASTS = [
  { name: "Rahul S. (SDE-1)", roast: "3/10. Beta, even my printer has more output than you.", category: "Experience" },
  { name: "Priya M. (Marketing)", roast: "2/10. Communication level is lower than my BP after seeing this.", category: "Skills" },
  { name: "Ankit K. (Fresher)", roast: "1/10. Sharma Ji ka beta already has 3 offers. You have 3 colors in your font.", category: "Overall" },
];

const Landing = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-32 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-saffron/10 via-transparent to-transparent -z-10"></div>
        
        <div className="mb-8 relative">
          <UncleAvatar className="scale-110" />
          <div className="absolute -top-4 -right-4 bg-saffron text-white text-xs font-bold px-3 py-1 rounded-full rotate-12 shadow-lg">
            30+ Years Experience
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Paste your resume.<br/>
          <span className="text-saffron italic">Get destroyed.</span><br/>
          Thank us later.
        </h1>
        
        <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto">
          Finally, an HR who won't ghost you — <span className="text-white font-bold">he'll haunt you.</span>
        </p>

        <button 
          onClick={onStart}
          className="btn-primary flex items-center gap-3 text-xl px-12 group"
        >
          Roast Me, Uncle <Flame className="w-6 h-6 group-hover:animate-bounce" />
        </button>

        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-hindi uppercase tracking-widest text-sm">
            <Users className="w-4 h-4" /> Approved by Sharma Ji
          </div>
          <div className="flex items-center gap-2 font-hindi uppercase tracking-widest text-sm">
            Jugaad Technology™
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white/5 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-16 text-center uppercase tracking-tighter">
            Recently Destroyed Souls 💀
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_ROASTS.map((sample, i) => (
              <div key={i} className="glass-card p-8 hover:border-saffron/50 transition-colors">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 bg-white/10 rounded-full blur-sm"></div>
                  <div className="text-xs font-bold text-saffron uppercase">{sample.category}</div>
                </div>
                <p className="text-lg font-hindi italic mb-6">"{sample.roast}"</p>
                <div className="flex items-center gap-3">
                  <div className="text-sm font-bold text-white/40 line-through">{sample.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-white/40 text-sm">
        <p>Made with love and secondhand embarrassment</p>
        <p className="mt-2">© {new Date().getFullYear()} RoastMyResume.com — All rights rejected by Uncle.</p>
      </footer>
    </div>
  );
};

export default Landing;
