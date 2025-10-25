import { Award, Heart, Users, Star } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-teal-950 to-emerald-950">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/189349/pexels-photo-189349.jpeg?auto=compress&cs=tinysrgb&w=1920')] opacity-5 bg-cover bg-fixed"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white leading-tight">
              Your Gateway to
              <span className="block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent mt-2">
                Kerala's Treasures
              </span>
            </h2>

            <p className="text-xl text-amber-100/80 leading-relaxed">
              For over a decade, Ahfa Travels has been curating exceptional journeys through Kerala's most enchanting landscapes. We blend luxury, authenticity, and personalized service to create experiences that stay with you forever.
            </p>

            <p className="text-lg text-amber-100/70 leading-relaxed">
              From the misty peaks of Munnar to the serene backwaters of Alleppey, from pristine beaches to cultural festivals, we reveal Kerala's soul through carefully crafted itineraries and intimate local connections.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8">
              {[
                { icon: Award, label: '15+ Years', sublabel: 'Excellence' },
                { icon: Users, label: '10,000+', sublabel: 'Happy Travelers' },
                { icon: Heart, label: '98%', sublabel: 'Satisfaction' },
                { icon: Star, label: '500+', sublabel: '5-Star Reviews' },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 backdrop-blur-sm rounded-xl p-6 border border-amber-500/20 hover:border-amber-400/50 transition-all duration-500 hover:-translate-y-1"
                  >
                    <Icon className="w-8 h-8 text-amber-400 mb-3" strokeWidth={2} />
                    <div className="text-3xl font-bold text-white">{stat.label}</div>
                    <div className="text-sm text-amber-100/70">{stat.sublabel}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-teal-500/20 rounded-3xl blur-2xl"></div>
            <img
              src="https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Kerala backwaters with traditional houseboat"
              className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              style={{ animation: 'slowFloat 6s ease-in-out infinite' }}
            />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slowFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}
