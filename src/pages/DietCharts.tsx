import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DietChartModal from "@/components/DietChartModal";
import { useState } from "react";
import { 
  FileText, 
  Plus,
  Calendar,
  Clock,
  User,
  Download,
  Edit,
  Eye,
  Leaf,
  Utensils,
  Target
} from "lucide-react";

const DietCharts = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dietCharts = [
    {
      id: 1,
      patientName: "Priya Sharma",
      planName: "Anti-Inflammatory Protocol",
      dosha: "Vata-Pitta",
      duration: "4 weeks",
      created: "2024-01-20",
      status: "Active",
      meals: 4,
      calories: 1800,
      focus: ["Digestive Health", "Inflammation Reduction"]
    },
    {
      id: 2,
      patientName: "Rajesh Kumar", 
      planName: "Kapha Weight Management",
      dosha: "Kapha-Vata",
      duration: "6 weeks",
      created: "2024-01-15",
      status: "Completed",
      meals: 3,
      calories: 1600,
      focus: ["Weight Loss", "Metabolism Boost"]
    },
    {
      id: 3,
      patientName: "Anita Reddy",
      planName: "Kapha Balancing Diet",
      dosha: "Kapha",
      duration: "8 weeks", 
      created: "2024-01-18",
      status: "Active",
      meals: 3,
      calories: 1500,
      focus: ["Kapha Balance", "Energy Enhancement"]
    }
  ];

  const quickTemplates = [
    {
      name: "Vata Pacifying Diet",
      description: "Warm, grounding foods for Vata constitution",
      duration: "2-4 weeks",
      meals: 4,
      icon: "🌿"
    },
    {
      name: "Pitta Cooling Protocol", 
      description: "Cool, soothing foods to balance Pitta",
      duration: "4-6 weeks",
      meals: 3,
      icon: "❄️"
    },
    {
      name: "Kapha Energizing Plan",
      description: "Light, stimulating foods for Kapha balance",
      duration: "6-8 weeks", 
      meals: 3,
      icon: "⚡"
    },
    {
      name: "Detox & Cleansing",
      description: "Gentle detox with Ayurvedic principles",
      duration: "2 weeks",
      meals: 4,
      icon: "🌟"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <FileText className="w-8 h-8 text-accent-warm" />
                Diet Chart Management
              </h1>
              <p className="text-muted-foreground">
                Create, manage, and track personalized Ayurvedic diet plans for your patients.
              </p>
            </div>
            <Button className="flex items-center gap-2" onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4" />
              Create New Diet Chart
            </Button>
          </div>
        </div>

        {/* Quick Templates */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-healing" />
            Quick Start Templates
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickTemplates.map((template, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-smooth cursor-pointer border-border/50">
                <CardContent className="p-4">
                  <div className="text-center mb-3">
                    <div className="text-3xl mb-2">{template.icon}</div>
                    <h3 className="font-medium text-foreground text-sm">{template.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 text-center">{template.description}</p>
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>{template.duration}</span>
                    <span>{template.meals} meals/day</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Diet Charts List */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-primary" />
            Recent Diet Charts
          </h2>
          
          <div className="grid gap-6">
            {dietCharts.map((chart) => (
              <Card key={chart.id} className="shadow-card hover:shadow-glow transition-smooth border-border/50">
                <CardContent className="p-6">
                  <div className="grid lg:grid-cols-4 gap-6 items-start">
                    {/* Chart Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-warm flex items-center justify-center">
                          <FileText className="w-6 h-6 text-accent-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-1">{chart.planName}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <User className="w-3 h-3" />
                            <span>{chart.patientName}</span>
                            <Badge variant="outline" className="text-xs">{chart.dosha}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{chart.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>Created {new Date(chart.created).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Plan Details */}
                    <div>
                      <h4 className="font-medium text-foreground mb-3">Plan Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Daily Calories:</span>
                          <span className="font-medium">{chart.calories}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Meals per Day:</span>
                          <span className="font-medium">{chart.meals}</span>
                        </div>
                        <div className="mt-3">
                          <span className="text-muted-foreground text-xs block mb-2">Focus Areas:</span>
                          <div className="flex flex-wrap gap-1">
                            {chart.focus.map((focus, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {focus}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                      <Badge 
                        variant={chart.status === "Active" ? "default" : "secondary"}
                        className="w-fit"
                      >
                        {chart.status}
                      </Badge>
                      <div className="grid grid-cols-3 gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button size="sm" variant="healing" className="w-full">
                        <Leaf className="w-3 h-3 mr-1" />
                        View Full Plan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create New Chart CTA */}
        <Card className="mt-8 bg-gradient-healing/5 border-healing/20">
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-gradient-healing flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-healing-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Create Your First Diet Chart</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start creating personalized Ayurvedic diet plans that integrate traditional wisdom with modern nutritional science.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="healing" size="lg" onClick={() => setIsModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create from Scratch
              </Button>
              <Button variant="outline" size="lg">
                <Target className="w-4 h-4 mr-2" />
                Use Template
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DietCharts;