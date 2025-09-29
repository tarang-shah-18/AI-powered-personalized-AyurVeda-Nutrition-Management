import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Database, 
  Users, 
  FileText, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Globe,
  CheckCircle,
  Heart,
  Target,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-ayurveda.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Home = () => {
  const features = [
    {
      icon: Database,
      title: "Comprehensive Food Database",
      description: "8,000+ food items with Ayurvedic properties, nutritional data, and cultural variety.",
    },
    {
      icon: Users,
      title: "Patient Management",
      description: "Complete patient profiles with health parameters, dietary habits, and progress tracking.",
    },
    {
      icon: FileText,
      title: "Automated Diet Charts",
      description: "Generate balanced, Ayurveda-compliant diet plans with recipe-based analysis.",
    },
    {
      icon: BarChart3,
      title: "Nutrient Analysis",
      description: "Scientific calculations with Ayurvedic principles integration for holistic care.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Enterprise-grade security ensuring patient data privacy and regulatory compliance.",
    },
    {
      icon: Smartphone,
      title: "Mobile Ready",
      description: "Access your practice management tools on any device, anywhere.",
    },
  ];

  const ayurvedicPrinciples = [
    "Six Tastes (Rasa) Classification",
    "Hot/Cold Food Properties", 
    "Digestibility Assessment",
    "Seasonal Recommendations",
    "Dosha-Specific Guidance",
    "Traditional Recipe Integration"
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-primary">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Ayurvedic Practice Management" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <Badge className="mb-4 bg-primary-glow/20 text-primary-foreground border-primary-glow">
                <Heart className="w-3 h-3 mr-1" />
                Ayurvedic Healthcare Technology
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                Transform Your 
                <span className="block text-accent"> Ayurvedic Practice</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Modern practice management software that seamlessly integrates traditional Ayurvedic principles with contemporary nutritional science.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    <Zap className="w-5 h-5 mr-2" />
                    Start Your Journey
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <Globe className="w-5 h-5 mr-2" />
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in-up lg:pl-8">
              <img 
                src={dashboardPreview} 
                alt="Dashboard Preview" 
                className="rounded-2xl shadow-glow border border-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-healing/20 text-healing border-healing/30">
              <Target className="w-3 h-3 mr-1" />
              Comprehensive Solution
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Modern Ayurvedic Practice
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bridge the gap between traditional wisdom and modern healthcare management with our comprehensive platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-glow transition-smooth border-border/50 bg-card">
                  <CardHeader>
                    <div className="bg-gradient-healing p-3 rounded-lg w-fit mb-3">
                      <Icon className="h-6 w-6 text-healing-foreground" />
                    </div>
                    <CardTitle className="text-foreground">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ayurvedic Principles Section */}
      <section className="py-20 bg-gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-accent-warm/20 text-accent-foreground border-accent-warm/30">
                <Leaf className="w-3 h-3 mr-1" />
                Traditional Wisdom
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Rooted in Ayurvedic Principles
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform respects and incorporates the time-tested principles of Ayurveda, ensuring your diet recommendations align with traditional healing wisdom.
              </p>
              <Link to="/food-database">
                <Button variant="warm" size="lg">
                  Explore Food Database
                </Button>
              </Link>
            </div>
            <div className="bg-white/80 rounded-2xl p-8 shadow-card">
              <h3 className="text-xl font-semibold text-foreground mb-6">Integrated Ayurvedic Classifications</h3>
              <div className="space-y-3">
                {ayurvedicPrinciples.map((principle, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-healing flex-shrink-0" />
                    <span className="text-foreground">{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Modernize Your Ayurvedic Practice?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join hundreds of practitioners who have transformed their workflow with our comprehensive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Start Free Trial
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;