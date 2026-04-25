'use client';
import { useState, useEffect } from 'react';

export default function DigitalClock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    // Set interval untuk update setiap detik
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mencegah error hidrasi (pencocokan waktu server & client)
  if (!time) return <div className="text-emerald-200">Memuat jam...</div>;

  return (
    <div className="flex flex-col items-center">
      <div className="bg-emerald-950/80 p-8 rounded-2xl border-b-8 border-yellow-900 shadow-2xl backdrop-blur-sm">
        <h1 className="text-6xl md:text-8xl font-mono font-bold text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]">
          {time.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          })}
        </h1>
        <p className="text-emerald-200/60 mt-2 text-center font-medium tracking-widest uppercase">
          Waktu Indonesia Barat
        </p>
      </div>
    </div>
  );
}