import { Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-teal-950 to-emerald-950 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Logo />
            <p className="text-amber-100/70 leading-relaxed">
              Crafting luxury Kerala experiences since 2010. Your trusted partner for unforgettable journeys through God's Own Country.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Tours', 'Experiences', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-amber-100/70 hover:text-amber-300 transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-white mb-4">Destinations</h4>
            <ul className="space-y-3">
              {['Munnar', 'Alleppey', 'Kovalam', 'Kochi', 'Wayanad', 'Thekkady'].map((dest) => (
                <li key={dest}>
                  <a href="#" className="text-amber-100/70 hover:text-amber-300 transition-colors duration-300">
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-12 h-12 bg-gradient-to-br from-teal-900/50 to-emerald-900/50 rounded-full flex items-center justify-center border border-amber-500/20 hover:border-amber-400/50 hover:bg-gradient-to-br hover:from-amber-400 hover:to-yellow-500 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-amber-300 group-hover:text-emerald-900" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-amber-500/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-amber-100/60 text-sm">
            © 2024 Ahfa Travels. All rights reserved.
          </p>
          <p className="text-amber-100/60 text-sm flex items-center gap-2">
            Crafted with <Heart className="w-4 h-4 text-amber-400 fill-amber-400" /> for Kerala lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
