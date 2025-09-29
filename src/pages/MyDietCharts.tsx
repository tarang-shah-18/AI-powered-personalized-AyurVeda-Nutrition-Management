import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Search, 
  Calendar,
  Download,
  Eye,
  Clock,
  User,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const MyDietCharts = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const dietCharts = [
    {
      id: 1,
      name: "Anti-Inflammatory Diet Plan",
      doctor: "Dr. Rajesh Kumar",
      dateCreated: "2024-01-20",
      validUntil: "2024-02-20",
      status: "Active",
      progress: 85,
      meals: ["Breakfast", "Mid-Morning", "Lunch", "Evening", "Dinner"],
      notes: "Focus on reducing Pitta dosha with cooling foods"
    },
    {
      id: 2,
      name: "Digestive Support Plan",
      doctor: "Dr. Rajesh Kumar", 
      dateCreated: "2024-01-10",
      validUntil: "2024-01-25",
      status: "Completed",
      progress: 100,
      meals: ["Breakfast", "Lunch", "Dinner"],
      notes: "Gentle foods to heal digestive system"
    },
    {
      id: 3,
      name: "Transition Diet Plan",
      doctor: "Dr. Rajesh Kumar",
      dateCreated: "2024-02-01",
      validUntil: "2024-03-01", 
      status: "Upcoming",
      progress: 0,
      meals: ["Breakfast", "Mid-Morning", "Lunch", "Evening", "Dinner"],
      notes: "Gradual transition to long-term maintenance diet"
    }
  ];

  const filteredCharts = dietCharts.filter(chart =>
    chart.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "default";
      case "Completed": return "secondary";
      case "Upcoming": return "outline";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active": return <Clock className="w-4 h-4" />;
      case "Completed": return <CheckCircle className="w-4 h-4" />;
      case "Upcoming": return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <FileText className="w-8 h-8 text-healing" />
                My Diet Charts
              </h1>
              <p className="text-muted-foreground">
                View and track your personalized Ayurvedic diet plans prescribed by your doctor.
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search diet charts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Diet Charts Grid */}
        <div className="grid gap-6">
          {filteredCharts.map((chart) => (
            <Card key={chart.id} className="shadow-card hover:shadow-glow transition-smooth border-border/50">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-4 gap-6 items-start">
                  {/* Chart Info */}
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-healing flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-healing-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-1">{chart.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <User className="w-3 h-3" />
                          <span>Prescribed by {chart.doctor}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{chart.notes}</p>
                        <div className="flex flex-wrap gap-1">
                          {chart.meals.map((meal) => (
                            <Badge key={meal} variant="outline" className="text-xs">
                              {meal}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chart Details */}
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Chart Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Created:</span>
                        <span>{new Date(chart.dateCreated).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Valid until:</span>
                        <span>{new Date(chart.validUntil).toLocaleDateString()}</span>
                      </div>
                      {chart.status === "Active" && (
                        <div>
                          <span className="text-muted-foreground">Progress:</span>
                          <div className="mt-1">
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="bg-gradient-healing h-2 rounded-full transition-all duration-300" 
                                style={{ width: `${chart.progress}%` }}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{chart.progress}% completed</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3">
                    <Badge 
                      variant={getStatusColor(chart.status)}
                      className="w-fit flex items-center gap-1"
                    >
                      {getStatusIcon(chart.status)}
                      {chart.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    </div>
                    {chart.status === "Active" && (
                      <Button size="sm" variant="healing" className="w-full">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Mark Today Complete
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredCharts.length === 0 && (
          <Card className="shadow-card border-border/50">
            <CardContent className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No diet charts found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search criteria" : "Your doctor hasn't assigned any diet charts yet"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyDietCharts;