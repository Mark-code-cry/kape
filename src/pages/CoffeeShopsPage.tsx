import { useState } from "react";
import { MapPin, Clock, Star } from "lucide-react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import FilterButtons from "@/components/FilterButtons";
import { getAllCoffeeShops } from "@/services/dataService";
import { filterShopsByDistrict, getUniqueDistricts } from "@/services/filterService";
import { searchCoffeeShops } from "@/services/searchService";

const CoffeeShopsPage = () => {
  const allShops = getAllCoffeeShops();
  const districts = getUniqueDistricts(allShops);
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All");

  const filtered = searchCoffeeShops(filterShopsByDistrict(allShops, district), search);

  return (
    <Layout>
      <div className="bg-warm-gradient py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Coffee Shops in Iloilo</h1>
          <p className="text-muted-foreground mb-8">Discover the best local cafés across the city</p>
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="w-full md:w-80">
              <SearchBar value={search} onChange={setSearch} placeholder="Search shops..." />
            </div>
            <FilterButtons options={districts} selected={district} onSelect={setDistrict} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No coffee shops found matching your criteria.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((shop, i) => (
              <div
                key={shop.id}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{shop.image}</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{shop.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4" /> {shop.district} · {shop.address}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{shop.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {shop.specialties.map((s) => (
                    <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{s}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-3">
                  <span className="flex items-center gap-1"><Star className="w-4 h-4 text-warm-gold" /> {shop.rating}</span>
                  <span>{shop.priceRange}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {shop.hours}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CoffeeShopsPage;
