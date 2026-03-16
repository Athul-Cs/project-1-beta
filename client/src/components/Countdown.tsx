"use client";

import { useState, useEffect } from "react";

const TARGET_DATE = new Date("2026-11-01T00:00:00").getTime();

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = TARGET_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-10">
      <TimeUnit value={timeLeft.days} label="Days" color="primary" />
      <div className="text-4xl sm:text-6xl font-bold text-gray-500 hidden sm:block mt-4">:</div>
      <TimeUnit value={timeLeft.hours} label="Hours" color="secondary" />
      <div className="text-4xl sm:text-6xl font-bold text-gray-500 hidden sm:block mt-4">:</div>
      <TimeUnit value={timeLeft.minutes} label="Minutes" color="primary" />
      <div className="text-4xl sm:text-6xl font-bold text-gray-500 hidden sm:block mt-4">:</div>
      <TimeUnit value={timeLeft.seconds} label="Seconds" color="secondary" />
    </div>
  );
}

function TimeUnit({ value, label, color }: { value: number; label: string; color: 'primary' | 'secondary' }) {
  const textColor = color === 'primary' ? 'neon-text-primary text-[#ff007f]' : 'neon-text-secondary text-[#00f0ff]';
  const borderColor = color === 'primary' ? 'neon-border-primary' : 'neon-border-secondary';
  
  return (
    <div className={`glass-panel border-2 ${borderColor} rounded-xl p-4 sm:p-6 w-24 sm:w-36 flex flex-col items-center justify-center transform transition-transform hover:scale-105`}>
      <span className={`text-4xl sm:text-6xl font-extrabold ${textColor} tabular-nums tracking-tighter`}>
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs sm:text-sm text-gray-400 mt-2 uppercase tracking-widest font-semibold">
        {label}
      </span>
    </div>
  );
}
