import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  LayoutDashboard, 
  Users, 
  Database, 
  FileText, 
  Menu, 
  X,
  Leaf,
  Calendar,
  UserCheck
} from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userType, setUserType] = useState<"doctor" | "patient">("doctor");
  const location = useLocation();

  const doctorItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Patients", href: "/patients", icon: Users },
    { name: "Food Database", href: "/food-database", icon: Database },
    { name: "Diet Charts", href: "/diet-charts", icon: FileText },
  ];

  const patientItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "My Dashboard", href: "/patient-dashboard", icon: LayoutDashboard },
    { name: "My Diet Charts", href: "/my-diet-charts", icon: FileText },
    { name: "My Profile", href: "/my-profile", icon: Users },
    { name: "Appointments", href: "/my-appointments", icon: Calendar },
  ];

  const navigationItems = userType === "doctor" ? doctorItems : patientItems;

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <Leaf className="w-8 h-8 text-healing" />
              <span className="text-xl font-bold text-healing">AyurVeda Pro</span>
              <Badge variant="outline" className="ml-2 text-xs">
                {userType === "doctor" ? "Doctor" : "Patient"}
              </Badge>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* User Type Switcher */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant={userType === "doctor" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("doctor")}
                className="flex items-center gap-1"
              >
                <UserCheck className="w-3 h-3" />
                Doctor
              </Button>
              <Button
                variant={userType === "patient" ? "default" : "outline"}
                size="sm"
                onClick={() => setUserType("patient")}
                className="flex items-center gap-1"
              >
                <Users className="w-3 h-3" />
                Patient
              </Button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.href
                      ? 'text-healing bg-healing/10'
                      : 'text-muted-foreground hover:text-healing'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
              {/* Mobile User Type Switcher */}
              <div className="flex gap-2 px-3 py-2 mb-2">
                <Button
                  variant={userType === "doctor" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("doctor")}
                  className="flex-1 flex items-center gap-1"
                >
                  <UserCheck className="w-3 h-3" />
                  Doctor
                </Button>
                <Button
                  variant={userType === "patient" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("patient")}
                  className="flex-1 flex items-center gap-1"
                >
                  <Users className="w-3 h-3" />
                  Patient
                </Button>
              </div>
              
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === item.href
                      ? 'text-healing bg-healing/10'
                      : 'text-muted-foreground hover:text-healing'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;