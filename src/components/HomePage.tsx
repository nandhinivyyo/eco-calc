import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calculator, Leaf, TreePine, Zap } from "lucide-react";
import heroImage from "@/assets/hero-forest.jpg";

const HomePage = () => {
  const motivationalQuotes = [
    "The Earth does not belong to us; we belong to the Earth.",
    "Small acts, when multiplied by millions of people, can transform the world.",
    "The best time to plant a tree was 20 years ago. The second best time is now."
  ];

  const features = [
    {
      icon: Calculator,
      title: "Calculate Impact",
      description: "Measure your carbon footprint with our comprehensive calculator"
    },
    {
      icon: TreePine,
      title: "Track Progress",
      description: "Monitor your environmental improvements over time"
    },
    {
      icon: Zap,
      title: "Take Action",
      description: "Get personalized recommendations to reduce your impact"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <img 
          src={heroImage} 
          alt="Forest canopy" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Calculate Your
              <span className="block bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
                Carbon Footprint
              </span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-green-100 animate-fade-in">
              Take the first step towards a sustainable future
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-scale-in">
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-primary hover:bg-green-50 shadow-nature-lg"
              >
                <Link to="/calculate" className="flex items-center space-x-2">
                  <Calculator className="h-5 w-5" />
                  <span>Start Calculating</span>
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <Link to="/register">New User? Register Here</Link>
              </Button>
            </div>

            {/* Motivational Quotes */}
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {motivationalQuotes.map((quote, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-6">
                    <p className="text-green-100 italic text-sm">{quote}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Leaf className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Choose EcoCalc?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users taking action for our planet
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, description }, index) => (
              <Card key={index} className="shadow-nature-md hover:shadow-nature-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{title}</h3>
                  <p className="text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 text-green-100">
            Start your journey towards carbon neutrality today
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-white text-primary hover:bg-green-50"
          >
            <Link to="/calculate">Calculate Your Footprint</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;