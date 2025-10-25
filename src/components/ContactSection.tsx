import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-emerald-950 to-teal-950">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg?auto=compress&cs=tinysrgb&w=1920')] opacity-5 bg-cover bg-fixed"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-white">
            Begin Your
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent ml-3">
              Journey
            </span>
          </h2>
          <p className="text-xl text-amber-100/80 max-w-2xl mx-auto">
            Let us craft your perfect Kerala experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20">
              <h3 className="text-3xl font-serif font-bold text-white mb-6">Get in Touch</h3>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                  { icon: Mail, label: 'Email', value: 'info@ahfatravels.com' },
                  { icon: MapPin, label: 'Location', value: 'Kochi, Kerala, India' },
                ].map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-emerald-900" strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="text-amber-300 text-sm font-semibold">{contact.label}</div>
                        <div className="text-white text-lg">{contact.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/30">
              <p className="text-amber-100/90 text-lg leading-relaxed italic">
                "Experience the magic of Kerala with personalized itineraries, luxury accommodations, and expert local guides. Your dream vacation awaits."
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 space-y-6">
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-4 bg-emerald-950/50 border border-amber-500/30 rounded-xl text-white placeholder-amber-100/50 focus:outline-none focus:border-amber-400/60 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-4 bg-emerald-950/50 border border-amber-500/30 rounded-xl text-white placeholder-amber-100/50 focus:outline-none focus:border-amber-400/60 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-6 py-4 bg-emerald-950/50 border border-amber-500/30 rounded-xl text-white placeholder-amber-100/50 focus:outline-none focus:border-amber-400/60 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
                required
              />

              <select
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-6 py-4 bg-emerald-950/50 border border-amber-500/30 rounded-xl text-white focus:outline-none focus:border-amber-400/60 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300"
                required
              >
                <option value="">Select Destination</option>
                <option value="munnar">Munnar</option>
                <option value="alleppey">Alleppey</option>
                <option value="kovalam">Kovalam</option>
                <option value="kochi">Kochi</option>
                <option value="wayanad">Wayanad</option>
                <option value="thekkady">Thekkady</option>
                <option value="custom">Custom Package</option>
              </select>

              <textarea
                placeholder="Tell us about your dream Kerala vacation..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-6 py-4 bg-emerald-950/50 border border-amber-500/30 rounded-xl text-white placeholder-amber-100/50 focus:outline-none focus:border-amber-400/60 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="group w-full py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-900 font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-500 hover:scale-105 flex items-center justify-center gap-3"
            >
              <span>Send Inquiry</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
