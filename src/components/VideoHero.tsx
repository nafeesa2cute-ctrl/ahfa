import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Logo from './Logo';

const videoSources = [
  'https://images.pexels.com/videos/4887/pexels-photo-4887.jpeg',
  'https://images.pexels.com/videos/2491281/free-video-2491281.jpg',
  'https://images.pexels.com/videos/3571264/free-video-3571264.jpg',
];

export default function VideoHero() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentVideo((prev) => (prev + 1) % videoSources.length);
        setIsTransitioning(false);
      }, 1000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 z-10"></div>

      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Kerala backwaters with lush greenery"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            animation: 'slowZoom 20s ease-in-out infinite alternate',
          }}
        />
      </div>

      <div className="absolute top-8 left-8 z-30">
        <Logo />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4">
        <div className="space-y-8 animate-fadeIn">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            Discover the Soul
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">
              of Kerala
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-amber-100/90 font-light tracking-wide max-w-2xl mx-auto">
            Immerse yourself in backwaters, tea plantations, and pristine beaches
          </p>

          <button className="group relative px-12 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-lg font-semibold rounded-full overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50">
            <span className="relative z-10">Explore Tours</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-10 h-10 text-amber-300" strokeWidth={2} />
      </div>

      <style>{`
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out;
        }
      `}</style>
    </div>
  );
}
