import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Zap, Car, Home, Utensils, Plane } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CarbonData {
  userId: string;
  transport: {
    carMiles: string;
    carType: string;
    publicTransport: string;
    flights: string;
  };
  energy: {
    electricity: string;
    gas: string;
    energySource: string;
  };
  lifestyle: {
    diet: string;
    shopping: string;
    waste: string;
  };
}

const CalculatePage = () => {
  const [carbonData, setCarbonData] = useState<CarbonData>({
    userId: "",
    transport: {
      carMiles: "",
      carType: "",
      publicTransport: "",
      flights: ""
    },
    energy: {
      electricity: "",
      gas: "",
      energySource: ""
    },
    lifestyle: {
      diet: "",
      shopping: "",
      waste: ""
    }
  });
  
  const [result, setResult] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (category: keyof CarbonData, field: string, value: string) => {
    if (category === "userId") {
      setCarbonData(prev => ({ ...prev, userId: value }));
    } else {
      setCarbonData(prev => ({
        ...prev,
        [category]: {
          ...prev[category],
          [field]: value
        }
      }));
    }
  };

  const calculateCarbonFootprint = () => {
    setIsCalculating(true);
    
    // Carbon calculation logic (simplified)
    let totalEmissions = 0;
    
    // Transport emissions
    const carMiles = parseFloat(carbonData.transport.carMiles) || 0;
    const carMultiplier = carbonData.transport.carType === "electric" ? 0.2 : 
                         carbonData.transport.carType === "hybrid" ? 0.4 : 0.8;
    totalEmissions += carMiles * carMultiplier * 12; // Annual
    
    const publicTransport = parseFloat(carbonData.transport.publicTransport) || 0;
    totalEmissions += publicTransport * 0.3 * 12;
    
    const flights = parseFloat(carbonData.transport.flights) || 0;
    totalEmissions += flights * 2.5;
    
    // Energy emissions
    const electricity = parseFloat(carbonData.energy.electricity) || 0;
    const energyMultiplier = carbonData.energy.energySource === "renewable" ? 0.1 :
                           carbonData.energy.energySource === "mixed" ? 0.5 : 1.0;
    totalEmissions += electricity * energyMultiplier * 12;
    
    const gas = parseFloat(carbonData.energy.gas) || 0;
    totalEmissions += gas * 2.3 * 12;
    
    // Lifestyle emissions
    const dietMultiplier = carbonData.lifestyle.diet === "vegan" ? 1.5 :
                          carbonData.lifestyle.diet === "vegetarian" ? 2.5 :
                          carbonData.lifestyle.diet === "mixed" ? 4.0 : 5.5;
    totalEmissions += dietMultiplier * 365;
    
    const shopping = parseFloat(carbonData.lifestyle.shopping) || 0;
    totalEmissions += shopping * 0.5 * 12;
    
    const wasteMultiplier = carbonData.lifestyle.waste === "minimal" ? 0.5 :
                           carbonData.lifestyle.waste === "average" ? 1.0 : 1.5;
    totalEmissions += 500 * wasteMultiplier;
    
    // Simulate calculation time
    setTimeout(() => {
      const finalResult = Math.round(totalEmissions * 100) / 100;
      setResult(finalResult);
      setIsCalculating(false);
      
      toast({
        title: "Calculation Complete!",
        description: `Carbon footprint for User ${carbonData.userId}: ${finalResult} kg CO₂`,
      });
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!carbonData.userId.trim()) {
      toast({
        title: "User ID Required",
        description: "Please enter your registered User ID to continue",
        variant: "destructive"
      });
      return;
    }
    
    calculateCarbonFootprint();
  };

  if (result !== null) {
    const getImpactLevel = (emissions: number) => {
      if (emissions < 3000) return { level: "Low", color: "text-success", bg: "bg-success/10" };
      if (emissions < 6000) return { level: "Medium", color: "text-yellow-600", bg: "bg-yellow-100" };
      return { level: "High", color: "text-destructive", bg: "bg-destructive/10" };
    };

    const impact = getImpactLevel(result);

    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-nature-lg animate-scale-in">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-foreground">
                  Your Carbon Footprint
                </CardTitle>
                <CardDescription>
                  Annual CO₂ emissions calculation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className={`p-8 rounded-lg text-center ${impact.bg}`}>
                  <p className="text-sm text-muted-foreground mb-2">Annual Emissions</p>
                  <p className="text-4xl font-bold text-foreground mb-2">{result}</p>
                  <p className="text-lg text-muted-foreground mb-4">kg CO₂ equivalent</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${impact.color} ${impact.bg}`}>
                    {impact.level} Impact
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-card rounded-lg">
                    <p className="text-sm text-muted-foreground">World Average</p>
                    <p className="text-2xl font-bold text-foreground">4,800 kg</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-card rounded-lg">
                    <p className="text-sm text-muted-foreground">Target Goal</p>
                    <p className="text-2xl font-bold text-success">2,300 kg</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Recommendations:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Consider using renewable energy sources</li>
                    <li>• Reduce car usage and choose public transport</li>
                    <li>• Adopt a more plant-based diet</li>
                    <li>• Minimize waste and increase recycling</li>
                  </ul>
                </div>

                <div className="flex space-x-4">
                  <Button 
                    onClick={() => setResult(null)} 
                    variant="outline" 
                    className="flex-1"
                  >
                    Calculate Again
                  </Button>
                  <Button asChild className="flex-1">
                    <a href="/rankings">View Rankings</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Calculator className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Carbon Footprint Calculator
            </h1>
            <p className="text-xl text-muted-foreground">
              Answer a few questions to calculate your environmental impact
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* User ID */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  <span>User Identification</span>
                </CardTitle>
                <CardDescription>
                  Enter your registered User ID to track your carbon footprint
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="userId">User ID *</Label>
                  <Input
                    id="userId"
                    type="text"
                    placeholder="e.g., 123a"
                    value={carbonData.userId}
                    onChange={(e) => handleInputChange("userId", "", e.target.value)}
                    required
                    className="font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Don't have an ID? <a href="/register" className="text-primary hover:underline">Register here</a>
                  </p>
                </div>
              </CardContent>
            </Card>
            {/* Transportation */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Car className="h-5 w-5 text-primary" />
                  <span>Transportation</span>
                </CardTitle>
                <CardDescription>
                  Tell us about your travel habits
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Car miles per month</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 500"
                    value={carbonData.transport.carMiles}
                    onChange={(e) => handleInputChange("transport", "carMiles", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Car type</Label>
                  <Select
                    value={carbonData.transport.carType}
                    onValueChange={(value) => handleInputChange("transport", "carType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select car type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electric">Electric</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="gasoline">Gasoline</SelectItem>
                      <SelectItem value="diesel">Diesel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Public transport hours/month</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 20"
                    value={carbonData.transport.publicTransport}
                    onChange={(e) => handleInputChange("transport", "publicTransport", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Flight hours per year</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 10"
                    value={carbonData.transport.flights}
                    onChange={(e) => handleInputChange("transport", "flights", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Energy */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Home Energy</span>
                </CardTitle>
                <CardDescription>
                  Your household energy consumption
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Monthly electricity (kWh)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 300"
                    value={carbonData.energy.electricity}
                    onChange={(e) => handleInputChange("energy", "electricity", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Monthly gas (therms)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 50"
                    value={carbonData.energy.gas}
                    onChange={(e) => handleInputChange("energy", "gas", e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Energy source</Label>
                  <Select
                    value={carbonData.energy.energySource}
                    onValueChange={(value) => handleInputChange("energy", "energySource", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select energy source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="renewable">Renewable Energy</SelectItem>
                      <SelectItem value="mixed">Mixed Sources</SelectItem>
                      <SelectItem value="fossil">Fossil Fuels</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Lifestyle */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Utensils className="h-5 w-5 text-primary" />
                  <span>Lifestyle</span>
                </CardTitle>
                <CardDescription>
                  Your daily habits and consumption
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Diet type</Label>
                  <Select
                    value={carbonData.lifestyle.diet}
                    onValueChange={(value) => handleInputChange("lifestyle", "diet", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select diet type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      <SelectItem value="mixed">Mixed Diet</SelectItem>
                      <SelectItem value="meat-heavy">Meat Heavy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Monthly shopping ($)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 200"
                    value={carbonData.lifestyle.shopping}
                    onChange={(e) => handleInputChange("lifestyle", "shopping", e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Waste habits</Label>
                  <Select
                    value={carbonData.lifestyle.waste}
                    onValueChange={(value) => handleInputChange("lifestyle", "waste", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select waste habits" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimal">Minimal waste, high recycling</SelectItem>
                      <SelectItem value="average">Average waste production</SelectItem>
                      <SelectItem value="high">High waste, low recycling</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full" 
              disabled={isCalculating}
            >
              {isCalculating ? "Calculating..." : "Calculate My Carbon Footprint"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CalculatePage;