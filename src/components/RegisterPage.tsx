import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/services/api";

interface FormData {
  name: string;
  age: string;
  email: string;
  institute: string;
  department: string;
  year: string;
}

const RegisterPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    email: "",
    institute: "",
    department: "",
    year: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedId, setGeneratedId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const institutes = [
    "Green Valley College",
    "Eco Tech University", 
    "Sustainable Studies Institute"
  ];

  const departments = [
    "Computer Science",
    "Environmental Engineering",
    "Business Administration",
    "Mechanical Engineering", 
    "Biology"
  ];

  const years = ["1", "2", "3", "4"];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Basic validation
    if (!formData.name || !formData.age || !formData.email || !formData.institute || !formData.department || !formData.year) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      setIsLoading(false);
      return;
    }

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        age: parseInt(formData.age),
        institute: formData.institute,
        department: formData.department,
        year: formData.year
      };

      const userId = await registerUser(userData);
      setGeneratedId(userId);
      setIsSubmitted(true);
      
      toast({
        title: "Registration Successful!",
        description: `Your ID is ${userId}. Save this ID for future access.`,
      });
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "An error occurred during registration",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <Card className="shadow-nature-lg animate-scale-in">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-foreground">
                  Registration Complete!
                </CardTitle>
                <CardDescription>
                  Welcome to EcoCalc, {formData.name}!
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="p-6 bg-gradient-card rounded-lg border-2 border-success/20">
                  <p className="text-sm text-muted-foreground mb-2">Your Generated ID:</p>
                  <p className="text-3xl font-bold text-success font-mono">{generatedId}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Save this ID - you'll need it to access your carbon footprint data
                </p>
                <Button 
                  asChild 
                  className="w-full"
                >
                  <a href="/calculate">Start Calculating Your Footprint</a>
                </Button>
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
        <div className="max-w-md mx-auto">
          <Card className="shadow-nature-lg animate-fade-in">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-foreground">
                Join EcoCalc
              </CardTitle>
              <CardDescription>
                Register to start tracking your carbon footprint
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    min="16"
                    max="100"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    placeholder="Enter your age"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="institute">Institute</Label>
                  <Select 
                    value={formData.institute} 
                    onValueChange={(value) => handleInputChange("institute", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your institute" />
                    </SelectTrigger>
                    <SelectContent>
                      {institutes.map(institute => (
                        <SelectItem key={institute} value={institute}>
                          {institute}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select 
                    value={formData.department} 
                    onValueChange={(value) => handleInputChange("department", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map(department => (
                        <SelectItem key={department} value={department}>
                          {department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Select 
                    value={formData.year} 
                    onValueChange={(value) => handleInputChange("year", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map(year => (
                        <SelectItem key={year} value={year}>
                          Year {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Registering..." : "Register Account"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;