import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Calendar, 
  FileText, 
  TrendingUp,
  Heart,
  Apple,
  Clock,
  CheckCircle,
  AlertCircle,
  Activity
} from "lucide-react";

const PatientDashboard = () => {
  const patientData = {
    name: "Priya Sharma",
    age: 34,
    dosha: "Vata-Pitta",
    condition: "Digestive Issues",
    doctor: "Dr. Rajesh Kumar",
    nextAppointment: "2024-02-15",
    dietPlan: "Anti-Inflammatory"
  };

  const todaysMeals = [
    { time: "Breakfast", meal: "Oatmeal with almonds", status: "completed" },
    { time: "Mid-Morning", meal: "Herbal tea with ginger", status: "completed" },
    { time: "Lunch", meal: "Quinoa salad with vegetables", status: "pending" },
    { time: "Evening", meal: "Coconut water", status: "pending" },
    { time: "Dinner", meal: "Moong dal with rice", status: "pending" }
  ];

  const progressMetrics = [
    { label: "Weight Goal", current: 65, target: 62, unit: "kg", progress: 60 },
    { label: "Water Intake", current: 6, target: 8, unit: "glasses", progress: 75 },
    { label: "Diet Compliance", current: 85, target: 95, unit: "%", progress: 85 }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <User className="w-8 h-8 text-healing" />
                Welcome back, {patientData.name}
              </h1>
              <p className="text-muted-foreground">
                Track your wellness journey and stay on top of your Ayurvedic diet plan.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{patientData.dosha}</Badge>
              <Badge variant="default">{patientData.condition}</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Quick Stats & Today's Meals */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {progressMetrics.map((metric, index) => (
                <Card key={index} className="shadow-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">{metric.label}</span>
                      <Activity className="w-4 h-4 text-healing" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-2">
                      {metric.current} {metric.unit}
                    </div>
                    <Progress value={metric.progress} className="mb-2" />
                    <p className="text-xs text-muted-foreground">
                      Target: {metric.target} {metric.unit}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Today's Meal Plan */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Apple className="w-5 h-5 text-healing" />
                  Today's Meal Plan
                </CardTitle>
                <CardDescription>
                  Follow your personalized Ayurvedic diet schedule
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todaysMeals.map((meal, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gradient-subtle border border-border/50">
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{meal.time}</p>
                          <p className="text-sm text-muted-foreground">{meal.meal}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {meal.status === "completed" ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-orange-500" />
                        )}
                        <Badge variant={meal.status === "completed" ? "default" : "outline"}>
                          {meal.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Profile & Appointments */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-healing" />
                  Health Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-healing flex items-center justify-center mx-auto mb-3">
                      <User className="w-8 h-8 text-healing-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">{patientData.name}</h3>
                    <p className="text-sm text-muted-foreground">{patientData.age} years old</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dosha Type:</span>
                      <span className="font-medium">{patientData.dosha}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Plan:</span>
                      <span className="font-medium">{patientData.dietPlan}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Consulting Doctor:</span>
                      <span className="font-medium">{patientData.doctor}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <User className="w-4 h-4 mr-2" />
                    View Full Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Next Appointment */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-healing" />
                  Next Appointment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-healing flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-healing-foreground" />
                  </div>
                  <p className="font-semibold text-foreground mb-1">
                    {new Date(patientData.nextAppointment).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">with {patientData.doctor}</p>
                  <Button variant="healing" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    View Appointments
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    View Diet Charts
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Track Progress
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Heart className="w-4 h-4 mr-2" />
                    Health Log
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;