import { useState } from "react";
import { Clock, ChefHat } from "lucide-react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import { getAllBrewingGuides } from "@/services/dataService";
import { searchBrewingGuides } from "@/services/searchService";

const BrewingGuidePage = () => {
  const allGuides = getAllBrewingGuides();
  const [search, setSearch] = useState("");
  const filtered = searchBrewingGuides(allGuides, search);

  return (
    <Layout>
      <div className="bg-warm-gradient py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Brewing & Preparation Guide</h1>
          <p className="text-muted-foreground mb-8">Master the art of coffee brewing with these methods</p>
          <div className="w-full md:w-80">
            <SearchBar value={search} onChange={setSearch} placeholder="Search brewing methods..." />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {filtered.map((guide, i) => (
            <div
              key={guide.id}
              className="bg-card rounded-xl border border-border p-8 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">{guide.method}</h2>
                  <p className="text-sm text-muted-foreground mt-1">Best for: {guide.bestFor}</p>
                </div>
                <div className="flex gap-4 mt-3 md:mt-0 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><ChefHat className="w-4 h-4" /> {guide.difficulty}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {guide.brewTime}</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Equipment</h4>
                  <ul className="space-y-1">
                    {guide.equipment.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Steps</h4>
                  <ol className="space-y-1.5">
                    {guide.steps.map((step, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent font-semibold min-w-[20px]">{idx + 1}.</span> {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Pro Tips</h4>
                  <ul className="space-y-1">
                    {guide.tips.map((tip) => (
                      <li key={tip} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-warm-gold">★</span> {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default BrewingGuidePage;
