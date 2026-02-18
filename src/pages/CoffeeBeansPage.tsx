import { useState } from "react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import FilterButtons from "@/components/FilterButtons";
import { getAllCoffeeBeans } from "@/services/dataService";
import { filterBeansByVariety, getUniqueVarieties } from "@/services/filterService";
import { searchCoffeeBeans } from "@/services/searchService";

const CoffeeBeansPage = () => {
  const allBeans = getAllCoffeeBeans();
  const varieties = getUniqueVarieties(allBeans);
  const [search, setSearch] = useState("");
  const [variety, setVariety] = useState("All");

  const filtered = searchCoffeeBeans(filterBeansByVariety(allBeans, variety), search);

  return (
    <Layout>
      <div className="bg-warm-gradient py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Local Coffee Beans in Iloilo</h1>
          <p className="text-muted-foreground mb-8">Explore homegrown varieties from Panay Island and the Visayas</p>
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="w-full md:w-80">
              <SearchBar value={search} onChange={setSearch} placeholder="Search beans..." />
            </div>
            <FilterButtons options={varieties} selected={variety} onSelect={setVariety} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No coffee beans found.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((bean, i) => (
              <div
                key={bean.id}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary text-primary-foreground font-medium">{bean.variety}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">{bean.roastLevel}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{bean.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{bean.origin} · {bean.elevation}</p>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{bean.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {bean.flavorNotes.map((note) => (
                    <span key={note} className="text-xs px-2.5 py-1 rounded-full bg-accent/20 text-accent font-medium">{note}</span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">Process: {bean.process}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CoffeeBeansPage;
