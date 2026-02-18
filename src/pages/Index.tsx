import { Link } from "react-router-dom";
import { ArrowRight, MapPin, BookOpen, Bean } from "lucide-react";
import heroImage from "@/assets/hero-coffee.jpg";
import Layout from "@/components/Layout";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Iloilo coffee shop ambiance"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-cream mb-4 drop-shadow-lg">
            Kape ta Iloilo
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
            Discover the rich coffee culture of Iloilo City — from local shops to homegrown beans and traditional brewing
          </p>
          <Link
            to="/coffee-shops"
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Explore Coffee Shops <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-warm-gradient">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            What's Brewing?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<MapPin className="w-8 h-8" />}
              title="Coffee Shops"
              description="Explore the best local coffee shops across Iloilo City's districts"
              link="/coffee-shops"
            />
            <FeatureCard
              icon={<Bean className="w-8 h-8" />}
              title="Local Beans"
              description="Learn about homegrown coffee bean varieties from Panay Island and Visayas"
              link="/coffee-beans"
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Brewing Guides"
              description="Master different brewing methods from pour over to traditional Filipino style"
              link="/brewing-guide"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">About the Project</h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
           Kape ta Iloilo is a locally inspired coffee guide dedicated to showcasing the vibrant coffee scene in Iloilo City. It highlights homegrown coffee shops, locally roasted beans, and the unique café culture that brings Ilonggos together. From cozy neighborhood cafés to specialty roasters, the platform celebrates the flavors, craftsmanship, and community spirit that make Iloilo’s coffee experience truly special.
          </p>
        </div>
      </section>
    </Layout>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const FeatureCard = ({ icon, title, description, link }: FeatureCardProps) => (
  <Link
    to={link}
    className="group bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-border"
  >
    <div className="text-accent mb-4">{icon}</div>
    <h3 className="font-display text-xl font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    <span className="inline-flex items-center gap-1 mt-4 text-accent text-sm font-medium group-hover:gap-2 transition-all">
      Explore <ArrowRight className="w-4 h-4" />
    </span>
  </Link>
);

export default Index;
