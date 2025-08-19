import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SimpleGallery } from "@/components/ui/simple-gallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Users, 
  MapPin, 
  Wifi, 
  Car, 
  Trees, 
  Flame, 
  Bed,
  Coffee,
  Mountain
} from "lucide-react";
import { motion } from "framer-motion";

const House = () => {
  const houseImages = [
    "/lovable-uploads/23fafd04-9aa3-416e-9c2d-aaa039cce58f.png",
    "/lovable-uploads/9dc926de-aef4-4222-8b2c-b36b7ab6e4f0.png", 
    "/lovable-uploads/3583d74c-6901-497b-91ce-888c43cbcc22.png",
    "/lovable-uploads/602bc6b8-fad9-47b4-a71a-4b38beacd14c.png",
    "/lovable-uploads/24fcd359-b610-4871-8e6a-622366cb4256.png",
    "/lovable-uploads/d89c2b19-a68d-4b52-af88-a0c98c0bb9f9.png",
    "/lovable-uploads/0e44b0e9-7327-453a-978b-f457f9ea6d67.png",
    "/lovable-uploads/42c80c9f-88eb-422a-a123-ea47cd4e8dc4.png"
  ];

  const features = [
    { icon: Users, label: "Sleeps 7 Residents", description: "Shared rooms foster deep connections" },
    { icon: Coffee, label: "Daily Chef Lunches", description: "Fresh meals prepared daily" },
    { icon: Wifi, label: "Morning Co-working", description: "Focused work sessions together" },
    { icon: Flame, label: "Cozy Fireplace", description: "Evening gatherings & warmth" },
    { icon: Trees, label: "Nature Immersion", description: "Surrounded by ancient trees" },
    { icon: Mountain, label: "Community Hub Proximity", description: "5 min to community hub" }
  ];

  const amenities = [
    "Exposed beam architecture",
    "Multiple cozy bedrooms", 
    "Open-plan living areas",
    "Outdoor deck with BBQ",
    "Full kitchen facilities",
    "Rustic charm meets modern comfort"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-6 px-6 py-2 text-lg">
              <Home className="w-5 h-5 mr-2" />
              Your Residency Home
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              The Cabin
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Where <span className="text-primary font-semibold">coziness meets creativity</span>. 
              A rustic sanctuary designed for deep work, meaningful connections, 
              and proximity to the edge city's innovation ecosystem.
            </p>
          </motion.div>

          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-20"
          >
            <SimpleGallery images={houseImages} autoplay={true} interval={4000} />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Designed for <span className="text-primary">Connection</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every detail crafted to foster collaboration, creativity, and the perfect balance 
              between focused work and communal living.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl mx-auto mb-6 flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.label}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities & Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Rustic Luxury <br />
                <span className="text-primary">Meets Modern Comfort</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Start each morning with focused co-working sessions, then gather for chef-prepared 
                lunches that bring the community together. Exposed wooden beams and shared spaces 
                create the perfect atmosphere for both deep work and meaningful connections.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {amenities.map((amenity, index) => (
                  <motion.div
                    key={amenity}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{amenity}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <Card className="border-0 bg-gradient-to-br from-primary/5 to-accent/5 p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <Bed className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="text-2xl font-bold">Sleeps 7</h3>
                    <p className="text-muted-foreground">Most residents share cozy two-bed rooms</p>
                  </div>
                </div>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-accent/5 to-primary/5 p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <MapPin className="w-8 h-8 text-accent" />
                  <div>
                    <h3 className="text-2xl font-bold">5 Min to Community Hub</h3>
                    <p className="text-muted-foreground">Perfect proximity to the heart of innovation</p>
                  </div>
                </div>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-primary/5 to-accent/5 p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <Car className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="text-2xl font-bold">Easy Access</h3>
                    <p className="text-muted-foreground">Parking & transport connections included</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience the Magic?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join us in this unique space where innovation meets intimacy, 
              and every beam tells a story of creativity and collaboration.
            </p>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white text-primary hover:bg-white/90 border-white text-lg px-8 py-4"
            >
              Apply for Residency
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default House;