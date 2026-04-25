import React, { useState, useRef } from 'react';
import { Shield, Lock, Upload, FileText, X } from 'lucide-react';

const PERSONAS = [
  { id: 'uncle', name: 'HR Uncle', icon: '🧐', description: 'Disappointed, compares you to neighbors.' },
  { id: 'aunty', name: 'HR Aunty', icon: '💁‍♀️', description: 'Judgmental, gossipy, wants you married.' },
  { id: 'genz', name: 'GenZ Intern', icon: '🧢', description: 'Brainrot slang, no cap, your resume is mid.' },
  { id: 'manager', name: 'Passive-Aggressive Manager', icon: '💼', description: 'Corporate insults, per my last email.' },
];

const ResumeInput = ({ onSubmit }) => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [selectedPersona, setSelectedPersona] = useState('uncle');
  const [isPaid, setIsPaid] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const inputData = file ? { type: 'file', data: file } : { type: 'text', data: text };
    onSubmit({ ...inputData, persona: selectedPersona });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setText(''); 
    } else {
      alert("Please upload a PDF file, beta.");
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
            Choose Your Roaster & Upload
          </h2>
          <p className="text-white/60 font-hindi text-xl">
            Pick who you want to be destroyed by today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Persona Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {PERSONAS.map((p) => (
              <div 
                key={p.id}
                onClick={() => setSelectedPersona(p.id)}
                className={`p-4 glass-card cursor-pointer text-center transition-all border-2 ${selectedPersona === p.id ? 'border-saffron bg-saffron/10 scale-105' : 'border-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="text-3xl mb-2">{p.icon}</div>
                <h4 className="font-bold text-sm uppercase">{p.name}</h4>
                <p className="text-[10px] text-white/40 leading-tight mt-1">{p.description}</p>
              </div>
            ))}
          </div>

          {/* File Upload Area */}
          <div 
            onClick={() => !file && fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${file ? 'border-saffron bg-saffron/5' : 'border-white/20 hover:border-saffron/50 hover:bg-white/5'}`}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf"
              className="hidden"
            />
            
            {file ? (
              <div className="flex flex-col items-center">
                <FileText className="w-16 h-16 text-saffron mb-4" />
                <p className="text-xl font-bold">{file.name}</p>
                <p className="text-sm text-white/40 mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(); }}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
                >
                  <X className="w-4 h-4" /> Remove File
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <Upload className="w-16 h-16 text-white/20 mb-4" />
                <p className="text-xl font-bold mb-2">Click to upload PDF</p>
                <p className="text-white/40">Or drag and drop your resume here</p>
              </div>
            )}
          </div>

          <div className="text-center">
            <span className="bg-darkbg px-4 py-2 font-hindi text-white/20 uppercase tracking-widest text-sm relative z-10">
              OR PASTE TEXT
            </span>
            <div className="h-px bg-white/10 -mt-3 mb-10"></div>
          </div>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (e.target.value) setFile(null);
              }}
              placeholder="PASTE HERE: Experience, Skills, Education..."
              className="w-full h-60 input-field text-lg"
              disabled={!!file}
            ></textarea>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <div 
              onClick={() => setIsPaid(false)}
              className={`flex-1 p-6 glass-card cursor-pointer transition-all border-2 ${!isPaid ? 'border-saffron bg-saffron/5' : 'border-white/10 opacity-60'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl uppercase">Free Roast 🔥</h3>
                <div className="text-saffron font-black">₹0</div>
              </div>
              <p className="text-sm text-white/60">Get destroyed by your chosen roaster.</p>
            </div>

            <div className="flex-1 p-6 glass-card border-2 border-white/5 opacity-50 relative overflow-hidden">
              <div className="absolute top-3 right-3 bg-gold text-black text-[10px] font-black px-2 py-0.5 rounded rotate-12">
                COMING SOON
              </div>
              <h3 className="font-bold text-xl uppercase">Paid Fix 💼</h3>
              <p className="text-sm text-white/40">Professional resume optimization.</p>
            </div>
          </div>

          <div className="text-center">
            <button 
              type="submit"
              disabled={(!file && text.length < 50) || isPaid}
              className="btn-primary w-full md:w-auto px-20 uppercase tracking-widest text-xl"
            >
              Roast Me!
            </button>
            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/40">
              <Shield className="w-4 h-4" /> We don't store your resume. Pakka.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResumeInput;
