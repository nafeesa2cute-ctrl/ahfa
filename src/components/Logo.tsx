import { Waves, Palmtree } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3 group">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
        <div className="relative w-14 h-14 bg-gradient-to-br from-teal-600 via-emerald-600 to-teal-700 rounded-full flex items-center justify-center shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 to-transparent rounded-full"></div>
          <Waves className="w-6 h-6 text-amber-300 absolute top-3 left-3" strokeWidth={2.5} />
          <Palmtree className="w-7 h-7 text-ivory z-10" strokeWidth={2.5} />
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wider">
          <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">
            Ahfa
          </span>
          <span className="text-white ml-1">Travels</span>
        </h1>
        <p className="text-xs text-amber-200/80 tracking-widest uppercase">Kerala Luxury</p>
      </div>
    </div>
  );
}
