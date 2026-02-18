import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CoffeeShopsPage from "./pages/CoffeeShopsPage";
import CoffeeBeansPage from "./pages/CoffeeBeansPage";
import BrewingGuidePage from "./pages/BrewingGuidePage";
import CoffeeTypesPage from "./pages/CoffeeTypesPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/coffee-shops" element={<CoffeeShopsPage />} />
          <Route path="/coffee-beans" element={<CoffeeBeansPage />} />
          <Route path="/brewing-guide" element={<BrewingGuidePage />} />
          <Route path="/coffee-types" element={<CoffeeTypesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
