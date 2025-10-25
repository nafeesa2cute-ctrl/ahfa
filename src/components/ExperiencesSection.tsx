import { Ship, Coffee, Sparkles, Waves } from 'lucide-react';

const experiences = [
  {
    icon: Ship,
    title: 'Luxury Houseboats',
    description: 'Cruise through tranquil backwaters on premium houseboats with modern amenities and traditional charm.',
  },
  {
    icon: Coffee,
    title: 'Spice Plantations',
    description: 'Explore aromatic spice gardens and learn about cardamom, pepper, and cinnamon cultivation.',
  },
  {
    icon: Sparkles,
    title: 'Cultural Festivals',
    description: 'Witness vibrant Kathakali performances, temple festivals, and traditional boat races.',
  },
  {
    icon: Waves,
    title: 'Ayurvedic Wellness',
    description: 'Rejuvenate with authentic Ayurvedic treatments and holistic wellness therapies.',
  },
];

export default function ExperiencesSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-emerald-950 via-teal-900 to-emerald-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-white">
            Crafted
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent ml-3">
              Experiences
            </span>
          </h2>
          <p className="text-xl text-amber-100/80 max-w-2xl mx-auto">
            Every journey is meticulously designed for unforgettable memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-teal-900/50 to-emerald-900/50 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 hover:border-amber-400/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/10 group-hover:to-yellow-500/10 rounded-2xl transition-all duration-500"></div>

                <div className="relative space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Icon className="w-8 h-8 text-emerald-900" strokeWidth={2.5} />
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors duration-300">
                    {experience.title}
                  </h3>

                  <p className="text-amber-100/70 leading-relaxed">
                    {experience.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 30px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-30px, -30px); }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: floatDelayed 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
