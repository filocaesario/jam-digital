import DigitalClock from './DigitalClock';

export default function Home() {
  return (
    <main className="min-h-screenbg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900 via-slate-950 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-emerald-500 font-semibold tracking-tighter uppercase text-sm"> Jam Digital Indonesia</h2>
        </div>
        
        <DigitalClock />
        
        
      </div>
    </main>
  );
}