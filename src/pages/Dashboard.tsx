import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SearchModal from "@/components/SearchModal";
import { useState } from "react";
import { 
  Users, 
  FileText, 
  Database, 
  TrendingUp, 
  Calendar,
  Plus,
  Activity,
  Heart,
  Leaf,
  Clock,
  AlertCircle,
  Search
} from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const { toast } = useToast();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const stats = [
    {
      title: "Active Patients",
      value: "248",
      change: "+12%",
      icon: Users,
      color: "text-healing",
      bgColor: "bg-healing/10"
    },
    {
      title: "Diet Charts Created",
      value: "156",
      change: "+8%", 
      icon: FileText,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Food Items Analyzed",
      value: "2,847",
      change: "+24%",
      icon: Database,
      color: "text-accent-warm",
      bgColor: "bg-accent-warm/10"
    },
    {
      title: "Success Rate",
      value: "94.2%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-healing",
      bgColor: "bg-healing/10"
    }
  ];

  const recentPatients = [
    {
      name: "Priya Sharma",
      age: 34,
      condition: "Digestive Issues",
      lastVisit: "2 days ago",
      status: "Active"
    },
    {
      name: "Rajesh Kumar", 
      age: 45,
      condition: "Metabolic Balance",
      lastVisit: "1 week ago",
      status: "Follow-up"
    },
    {
      name: "Anita Reddy",
      age: 28,
      condition: "Weight Management", 
      lastVisit: "3 days ago",
      status: "Active"
    }
  ];

  const upcomingTasks = [
    {
      title: "Review patient diet compliance reports",
      time: "10:00 AM",
      priority: "High"
    },
    {
      title: "Update seasonal food recommendations",
      time: "2:30 PM", 
      priority: "Medium"
    },
    {
      title: "Patient consultation - Mrs. Gupta",
      time: "4:00 PM",
      priority: "High"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome back, Dr. Mehta
              </h1>
              <p className="text-muted-foreground">
                Here's your practice overview for today, {new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2" onClick={() => setIsSearchOpen(true)}>
                <Search className="w-4 h-4" />
                Quick Search
              </Button>
              <Link to="/patients">
                <Button variant="outline" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Add Patient
                </Button>
              </Link>
              <Link to="/diet-charts">
                <Button className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Create Diet Chart
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="shadow-card hover:shadow-glow transition-smooth border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {stat.change}
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Patients */}
          <Card className="lg:col-span-2 shadow-card border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-healing" />
                  Recent Patients
                </CardTitle>
                <CardDescription>Latest patient interactions and status updates</CardDescription>
              </div>
              <Link to="/patients">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPatients.map((patient, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-smooth">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-healing flex items-center justify-center">
                        <Heart className="w-5 h-5 text-healing-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{patient.name}</h4>
                        <p className="text-sm text-muted-foreground">Age {patient.age} • {patient.condition}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={patient.status === "Active" ? "default" : "secondary"}>
                        {patient.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{patient.lastVisit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Today's Tasks
              </CardTitle>
              <CardDescription>Upcoming activities and reminders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTasks.map((task, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border border-border/50">
                    <div className="flex-shrink-0 mt-1">
                      {task.priority === "High" ? (
                        <AlertCircle className="w-4 h-4 text-destructive" />
                      ) : (
                        <Clock className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{task.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{task.time}</span>
                        <Badge 
                          variant={task.priority === "High" ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {task.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent-warm" />
              Quick Actions
            </CardTitle>
            <CardDescription>Frequently used tools and features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link to="/food-database">
                <Button variant="healing" className="w-full h-20 flex-col gap-2" 
                  onClick={() => toast({
                    title: "Opening Food Database",
                    description: "Loading 8,000+ Ayurvedic food items..."
                  })}>
                  <Database className="w-6 h-6" />
                  Search Food Database
                </Button>
              </Link>
              <Link to="/diet-charts">
                <Button variant="warm" className="w-full h-20 flex-col gap-2"
                  onClick={() => toast({
                    title: "Diet Chart Generator",
                    description: "Creating personalized Ayurvedic nutrition plan..."
                  })}>
                  <FileText className="w-6 h-6" />
                  Generate Diet Chart
                </Button>
              </Link>
              <Link to="/patients">
                <Button variant="outline" className="w-full h-20 flex-col gap-2 hover:bg-healing/10"
                  onClick={() => toast({
                    title: "Patient Records",
                    description: "Accessing patient management system..."
                  })}>
                  <Users className="w-6 h-6" />
                  Patient Records
                </Button>
              </Link>
              <Button variant="outline" className="w-full h-20 flex-col gap-2 hover:bg-primary/10"
                onClick={() => toast({
                  title: "Ayurvedic Guide",
                  description: "Traditional wisdom and modern application guide coming soon!"
                })}>
                <Leaf className="w-6 h-6" />
                <span>Ayurvedic Guide</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
        />
      </div>
    </div>
  );
};

export default Dashboard;