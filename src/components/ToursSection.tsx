import TourCard from './TourCard';

const tours = [
  {
    title: 'Munnar Hills',
    description: 'Experience the misty tea plantations and rolling hills of Munnar. Wake up to breathtaking mountain views and explore spice gardens.',
    image: 'https://images.pexels.com/photos/4372142/pexels-photo-4372142.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '3 Days / 2 Nights',
    price: '₹25,000',
  },
  {
    title: 'Alleppey Backwaters',
    description: 'Cruise through serene backwaters on a luxury houseboat. Witness village life and enjoy traditional Kerala cuisine on water.',
    image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '2 Days / 1 Night',
    price: '₹30,000',
  },
  {
    title: 'Kovalam Beach',
    description: 'Relax on pristine golden beaches with swaying palms. Enjoy Ayurvedic spa treatments and fresh seafood by the Arabian Sea.',
    image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '4 Days / 3 Nights',
    price: '₹28,000',
  },
  {
    title: 'Kochi Heritage',
    description: 'Explore the historic Fort Kochi with colonial architecture, Chinese fishing nets, and vibrant spice markets.',
    image: 'https://images.pexels.com/photos/5340915/pexels-photo-5340915.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '2 Days / 1 Night',
    price: '₹18,000',
  },
  {
    title: 'Wayanad Wildlife',
    description: 'Adventure through dense forests, waterfalls, and wildlife sanctuaries. Perfect for nature lovers and trekking enthusiasts.',
    image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '3 Days / 2 Nights',
    price: '₹22,000',
  },
  {
    title: 'Thekkady Periyar',
    description: 'Discover spice plantations and take a boat safari in Periyar Wildlife Sanctuary. Spot elephants and exotic birds.',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '3 Days / 2 Nights',
    price: '₹24,000',
  },
];

export default function ToursSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-emerald-950 via-teal-950 to-emerald-950">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/730256/pexels-photo-730256.jpeg?auto=compress&cs=tinysrgb&w=1920')] opacity-5 bg-cover bg-fixed"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-white">
            Kerala
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent ml-3">
              Destinations
            </span>
          </h2>
          <p className="text-xl text-amber-100/80 max-w-3xl mx-auto leading-relaxed">
            Handcrafted luxury experiences across God's Own Country
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <div
              key={index}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <TourCard {...tour} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
