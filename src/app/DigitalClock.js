'use client';
import { useState, useEffect } from 'react';

export default function DigitalClock() {
  const [time, setTime] = useState(null);
  
  // State untuk menyimpan zona waktu yang sedang dipilih (Default: WIB)
  const [selectedZone, setSelectedZone] = useState('Asia/Jakarta');

  // Daftar zona waktu untuk Indonesia dan Luar Negeri
  const timezones = [
    { label: 'WIB (Jawa, Sumatra, dll)', value: 'Asia/Jakarta' },
    { label: 'WITA (Bali, Nusa Tenggara, dll)', value: 'Asia/Makassar' },
    { label: 'WIT (Maluku, Papua)', value: 'Asia/Jayapura' },
    { label: 'Tokyo, Jepang', value: 'Asia/Tokyo' },
    { label: 'London, Inggris', value: 'Europe/London' },
    { label: 'New York, Amerika Serikat', value: 'America/New_York' },
    { label: 'Makkah, Arab Saudi', value: 'Asia/Riyadh' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!time) return (
    <div className="flex items-center justify-center p-10">
      <div className="text-emerald-500 animate-pulse font-medium">Memuat waktu alam...</div>
    </div>
  );

  // Fungsi untuk memformat tanggal sesuai zona waktu
  const formatDate = (date, zone) => {
    return date.toLocaleDateString('id-ID', {
      timeZone: zone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      {/* Bingkai Jam: Kombinasi warna kayu (amber/yellow-900) dan hijau gelap (emerald-950) */}
      <div className="w-full bg-emerald-950 p-8 md:p-10 rounded-3xl border-[12px] border-[#5c4033] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        
        {/* Aksen hiasan daun tipis di background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800 rounded-full blur-3xl opacity-20 transform translate-x-10 -translate-y-10"></div>
        
        {/* Bagian Teks Jam */}
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-6xl md:text-7xl font-mono font-bold text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)] tracking-widest">
            {time.toLocaleTimeString('id-ID', {
              timeZone: selectedZone,
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            })}
          </h1>
          
          <p className="text-emerald-200/80 mt-4 text-center font-medium capitalize tracking-wide text-sm md:text-base">
            {formatDate(time, selectedZone)}
          </p>
        </div>

        {/* Pemisah visual */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-700/50 to-transparent my-6"></div>

        {/* Kontrol Pilihan Negara/Pulau */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          <label htmlFor="timezone-select" className="text-emerald-500/80 text-xs uppercase tracking-widest font-semibold">
            Pilih Lokasi
          </label>
          <select
            id="timezone-select"
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="w-full max-w-[250px] bg-[#1a3622] text-emerald-100 border border-emerald-800/50 rounded-lg p-2.5 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none text-center cursor-pointer shadow-inner"
          >
            {timezones.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}