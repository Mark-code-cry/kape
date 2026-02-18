import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-coffee-dark text-cream/80 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Kape ta Iloilo logo" className="w-6 h-6 object-contain" />
              <span className="font-display text-lg font-bold text-cream">Kape ta Iloilo</span>
            </div>
            <p className="text-sm leading-relaxed">
              Discover the rich coffee culture of Iloilo City — from local coffee shops to homegrown beans and brewing traditions.
            </p>
          </div>
          <div>
            <h3 className="font-display text-cream font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/coffee-shops" className="hover:text-warm-gold transition-colors">Coffee Shops</Link>
              <Link to="/coffee-beans" className="hover:text-warm-gold transition-colors">Coffee Beans</Link>
              <Link to="/brewing-guide" className="hover:text-warm-gold transition-colors">Brewing Guide</Link>
              <Link to="/coffee-types" className="hover:text-warm-gold transition-colors">Types of Coffee</Link>
            </div>
          </div>
          <div>
            <h3 className="font-display text-cream font-semibold mb-4">About</h3>
            <p className="text-sm leading-relaxed">
              A student project showcasing Iloilo's vibrant coffee scene.
            </p>
          </div>
        </div>
        <div className="border-t border-coffee-medium/30 mt-8 pt-6 text-center text-sm flex items-center justify-center gap-1">
          Made with the 3 kapetears &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
