 import React, { useState, useEffect } from 'react';

const LiveClock = () => {
  // Time state initialize kar rahe hain
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Har 1 second (1000ms) baad time update karne ke liye interval
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Component unmount hone par interval ko clear karna zaroori hai
    return () => clearInterval(timer);
  }, []);

  // Time, Date aur Day ko achhi tarah format karne ke liye options
  const formatTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formatDate = time.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white font-sans p-4">
      {/* Clock Card Container */}
      <div className="bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl p-8 max-w-sm w-full text-center transform transition hover:scale-105 duration-300">
        
        <h2 className="text-slate-400 text-sm font-semibold tracking-widest uppercase mb-2">
          Live Digital Clock
        </h2>
        
        {/* Live Time Display */}
        <div className="text-5xl font-extrabold tracking-wider text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] my-4 tabular-nums">
          {formatTime}
        </div>
        
        <hr className="border-slate-700 my-4" />
        
        {/* Current Date Display */}
        <div className="text-slate-300 font-medium text-sm">
          {formatDate}
        </div>

      </div>
    </div>
  );
};

export default LiveClock;