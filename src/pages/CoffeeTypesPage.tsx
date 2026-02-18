import Layout from "@/components/Layout";
import { getAllCoffeeTypes } from "@/services/dataService";

const CoffeeTypesPage = () => {
  const types = getAllCoffeeTypes();

  return (
    <Layout>
      <div className="bg-warm-gradient py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Types of Coffee</h1>
          <p className="text-muted-foreground">Learn about the four main coffee species found worldwide and in the Philippines</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {types.map((type, i) => (
            <div
              key={type.id}
              className="bg-card rounded-xl border border-border p-8 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display text-3xl font-bold text-foreground">{type.name}</h2>
                  <p className="text-sm text-muted-foreground italic">{type.scientificName}</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-medium">
                    Global: {type.globalShare}
                  </span>
                  <span className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">
                    Caffeine: {type.caffeineContent}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">{type.description}</p>
              <p className="text-sm text-foreground mb-4"><strong>Flavor Profile:</strong> {type.flavorProfile}</p>

              <div className="flex flex-wrap gap-2">
                {type.characteristics.map((c) => (
                  <span key={c} className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium">{c}</span>
                ))}
              </div>

              <p className="text-xs text-muted-foreground mt-4">Origin: {type.origin}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CoffeeTypesPage;
