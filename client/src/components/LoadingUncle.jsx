import React, { useState, useEffect } from 'react';
import UncleAvatar from './UncleAvatar';

const PERSONA_MESSAGES = {
  uncle: [
    "Uncle is reading your resume...",
    "Uncle is disappointed...",
    "Uncle is comparing you to neighbour's son...",
    "Uncle is checking Sharma Ji ka beta's LinkedIn...",
  ],
  aunty: [
    "Aunty is looking at your pictures...",
    "Aunty is calling your mother...",
    "Aunty is judging your life choices...",
    "Aunty is checking if you're single...",
  ],
  genz: [
    "Intern is checking your vibes...",
    "Intern thinks your resume is mid...",
    "Intern is googling if this is a meme...",
    "Intern is drinking iced coffee...",
  ],
  manager: [
    "Manager is circling back...",
    "Manager is checking the synergy...",
    "Manager is disappointed in the KPIs...",
    "Manager is writing a passive-aggressive email...",
  ]
};

const LoadingUncle = ({ persona = 'uncle' }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = PERSONA_MESSAGES[persona] || PERSONA_MESSAGES.uncle;

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [messages]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <UncleAvatar className="scale-125 mb-12" />
      <div className="h-12">
        <p className="text-2xl font-hindi text-gold animate-pulse">
          {messages[messageIndex]}
        </p>
      </div>
      <div className="mt-8 flex gap-2">
        <div className="w-3 h-3 bg-saffron rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-3 h-3 bg-saffron rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-3 h-3 bg-saffron rounded-full animate-bounce"></div>
      </div>
    </div>
  );
};

export default LoadingUncle;
