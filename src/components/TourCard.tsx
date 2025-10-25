interface TourCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
}

export default function TourCard({ title, description, image, duration, price }: TourCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:shadow-amber-500/30 cursor-pointer"
         style={{ transformStyle: 'preserve-3d' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-emerald-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>

      <img
        src={image}
        alt={title}
        className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform transition-transform duration-500 group-hover:translate-y-0">
        <div className="space-y-3">
          <h3 className="text-3xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors duration-300">
            {title}
          </h3>

          <p className="text-amber-100/90 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-amber-400/30">
            <span className="text-amber-300 font-semibold">{duration}</span>
            <span className="text-2xl font-bold text-white">{price}</span>
          </div>

          <button className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-900 font-bold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 hover:shadow-lg hover:shadow-amber-500/50">
            View Details
          </button>
        </div>
      </div>

      <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center z-20 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="text-emerald-900 font-bold text-sm">NEW</span>
      </div>
    </div>
  );
}
