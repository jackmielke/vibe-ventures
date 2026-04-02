// Vibe Code Residency App
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Patagonia from "./pages/Patagonia";
import Thailand from "./pages/Thailand";
import ThailandV1 from "./pages/ThailandV1";
import Form from "./pages/Form";
import Confirmation from "./pages/Confirmation";
import Admin from "./pages/Admin";
import Auth from "./pages/Auth";
import Sponsorship from "./pages/Sponsorship";
import SecretSponsorship from "./pages/SecretSponsorship";
import House from "./pages/House";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import Vibe from "./pages/Vibe";
import Gallery from "./pages/Gallery";
import BlueDesign from "./pages/BlueDesign";
import Robot from "./pages/Robot";
import PhotoTrail from "./pages/PhotoTrail";
import Galaxy from "./pages/Galaxy";
import ResidencyCalendar from "./pages/ResidencyCalendar";
import Payment from "./pages/Payment";
import Coin from "./pages/Coin";
import Portfolio from "./pages/Portfolio";
import PortfolioOld from "./pages/PortfolioOld";
import PortfolioAdmin from "./pages/PortfolioAdmin";
import MeditationArtifacts from "./pages/MeditationArtifacts";
import NotFound from "./pages/NotFound";
import VibeApp from "./pages/App";
import VibeVentures from "./pages/VibeVentures";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import VibeCamp from "./pages/VibeCamp";
import Store from "./pages/Store";
import ProductDetail from "./pages/ProductDetail";
import SanFrancisco from "./pages/SanFrancisco";
import VibeOSDocs from "./pages/VibeOSDocs";
import Backgrounds from "./pages/Backgrounds";
import AIChampion from "./pages/AIChampion";
import Vibey from "./pages/Viby";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vibe-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/patagonia-home" element={<Index />} />
          <Route path="/patagonia" element={<Patagonia />} />
          <Route path="/thailand" element={<Thailand />} />
          <Route path="/thailand-v1" element={<ThailandV1 />} />
          <Route path="/meditation-artifacts" element={<MeditationArtifacts />} />
          <Route path="/form" element={<Form />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/founding-partners" element={<SecretSponsorship />} />
          <Route path="/house" element={<House />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/vibe" element={<Vibe />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blue" element={<BlueDesign />} />
          <Route path="/robot" element={<Robot />} />
          <Route path="/photos" element={<PhotoTrail />} />
          <Route path="/galaxy" element={<Galaxy />} />
          <Route path="/calendar" element={<ResidencyCalendar />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/coin" element={<Coin />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio-old" element={<PortfolioOld />} />
          <Route path="/portfolio/admin" element={<PortfolioAdmin />} />
          <Route path="/app/*" element={<VibeApp />} />
          <Route path="/ventures" element={<VibeVentures />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/camp" element={<VibeCamp />} />
          <Route path="/store" element={<Store />} />
          <Route path="/store/product/:handle" element={<ProductDetail />} />
          <Route path="/sf" element={<SanFrancisco />} />
          <Route path="/docs" element={<VibeOSDocs />} />
           <Route path="/backgrounds" element={<Backgrounds />} />
           <Route path="/ai-champion" element={<AIChampion />} />
           <Route path="/vibey" element={<Vibey />} />
           <Route path="/viby" element={<Vibey />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </ThemeProvider>
</QueryClientProvider>
);

export default App;
