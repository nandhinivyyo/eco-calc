import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Zap, Car, Home, Utensils, Plane } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { calculateCarbonFootprint, validateUser, CarbonCalculationResponse } from "@/services/api";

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
    heatingType: string;
    homeSize: string;
  };
  lifestyle: {
    diet: string;
    shopping: string;
    recycling: string;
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
      heatingType: "",
      homeSize: ""
    },
    lifestyle: {
      diet: "",
      shopping: "",
      recycling: ""
    }
  });
  
  const [result, setResult] = useState<CarbonCalculationResponse | null>(null);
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

  const performCalculation = async () => {
    setIsCalculating(true);
    
    try {
      // First validate user exists
      const userExists = await validateUser(carbonData.userId.trim());
      if (!userExists) {
        toast({
          title: "Invalid User ID",
          description: "User ID not found. Please register first or check your ID.",
          variant: "destructive"
        });
        setIsCalculating(false);
        return;
      }

      // Prepare calculation data
      const calculationData = {
        userId: carbonData.userId.trim(),
        carMiles: parseFloat(carbonData.transport.carMiles) || 0,
        carType: carbonData.transport.carType || "compact",
        publicTransportHours: parseFloat(carbonData.transport.publicTransport) || 0,
        flightsPerYear: parseInt(carbonData.transport.flights) || 0,
        electricityBill: parseFloat(carbonData.energy.electricity) || 0,
        heatingType: carbonData.energy.heatingType || "gas",
        homeSize: carbonData.energy.homeSize || "medium",
        dietType: carbonData.lifestyle.diet || "omnivore",
        shoppingFrequency: carbonData.lifestyle.shopping || "monthly",
        recyclingFrequency: carbonData.lifestyle.recycling || "sometimes"
      };

      const result = await calculateCarbonFootprint(calculationData);
      setResult(result);
      
      toast({
        title: "Calculation Complete!",
        description: `Carbon footprint calculated and saved for User ${carbonData.userId}`,
      });
    } catch (error) {
      toast({
        title: "Calculation Failed",
        description: error instanceof Error ? error.message : "An error occurred during calculation",
        variant: "destructive"
      });
    } finally {
      setIsCalculating(false);
    }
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
    
    performCalculation();
  };

  if (result !== null) {
    const getImpactLevel = (impactLevel: string) => {
      if (impactLevel === "Low") return { level: "Low", color: "text-success", bg: "bg-success/10" };
      if (impactLevel === "Medium") return { level: "Medium", color: "text-yellow-600", bg: "bg-yellow-100" };
      return { level: "High", color: "text-destructive", bg: "bg-destructive/10" };
    };

    const impact = getImpactLevel(result.impactLevel);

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
                  <p className="text-4xl font-bold text-foreground mb-2">{result.totalEmissions}</p>
                  <p className="text-lg text-muted-foreground mb-4">kg CO₂ equivalent</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${impact.color} ${impact.bg}`}>
                    {impact.level} Impact
                  </span>
                </div>

                {/* Breakdown by category */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gradient-card rounded-lg">
                    <p className="text-sm text-muted-foreground">Transport</p>
                    <p className="text-xl font-bold text-foreground">{result.transportEmissions} kg</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-card rounded-lg">
                    <p className="text-sm text-muted-foreground">Energy</p>
                    <p className="text-xl font-bold text-foreground">{result.energyEmissions} kg</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-card rounded-lg">
                    <p className="text-sm text-muted-foreground">Lifestyle</p>
                    <p className="text-xl font-bold text-foreground">{result.lifestyleEmissions} kg</p>
                  </div>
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
                  <Label>Monthly electricity bill ($)</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 120"
                    value={carbonData.energy.electricity}
                    onChange={(e) => handleInputChange("energy", "electricity", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Heating type</Label>
                  <Select
                    value={carbonData.energy.heatingType}
                    onValueChange={(value) => handleInputChange("energy", "heatingType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select heating type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electric">Electric</SelectItem>
                      <SelectItem value="gas">Natural Gas</SelectItem>
                      <SelectItem value="oil">Oil</SelectItem>
                      <SelectItem value="solar">Solar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Home size</Label>
                  <Select
                    value={carbonData.energy.homeSize}
                    onValueChange={(value) => handleInputChange("energy", "homeSize", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select home size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (&lt; 1000 sq ft)</SelectItem>
                      <SelectItem value="medium">Medium (1000-2000 sq ft)</SelectItem>
                      <SelectItem value="large">Large (&gt; 2000 sq ft)</SelectItem>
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
                      <SelectItem value="pescatarian">Pescatarian</SelectItem>
                      <SelectItem value="omnivore">Omnivore</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Shopping frequency</Label>
                  <Select
                    value={carbonData.lifestyle.shopping}
                    onValueChange={(value) => handleInputChange("lifestyle", "shopping", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select shopping frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rarely">Rarely</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Recycling frequency</Label>
                  <Select
                    value={carbonData.lifestyle.recycling}
                    onValueChange={(value) => handleInputChange("lifestyle", "recycling", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select recycling frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="never">Never</SelectItem>
                      <SelectItem value="sometimes">Sometimes</SelectItem>
                      <SelectItem value="often">Often</SelectItem>
                      <SelectItem value="always">Always</SelectItem>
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