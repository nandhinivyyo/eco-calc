import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Calculator, Trophy, UserPlus } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Leaf },
    { path: "/calculate", label: "Calculate", icon: Calculator },
    { path: "/rankings", label: "Rankings", icon: Trophy },
    { path: "/register", label: "Register", icon: UserPlus },
  ];

  return (
    <nav className="bg-card shadow-nature-sm border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              EcoCalc
            </span>
          </Link>

          <div className="flex space-x-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Button
                key={path}
                asChild
                variant={location.pathname === path ? "default" : "ghost"}
                className="flex items-center space-x-2"
              >
                <Link to={path}>
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;