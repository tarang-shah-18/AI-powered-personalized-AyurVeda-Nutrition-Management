import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Calendar, 
  Search, 
  Clock,
  User,
  Phone,
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle,
  Video,
  Plus
} from "lucide-react";

const MyAppointments = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Rajesh Kumar",
      specialty: "Ayurvedic Physician",
      date: "2024-02-15",
      time: "10:00 AM",
      type: "Follow-up Consultation",
      mode: "In-person",
      location: "Ayurveda Wellness Center, Mumbai",
      status: "Confirmed",
      notes: "Review diet plan progress and adjust if needed"
    },
    {
      id: 2,
      doctor: "Dr. Anita Sharma",
      specialty: "Panchakarma Specialist", 
      date: "2024-02-20",
      time: "2:30 PM",
      type: "Detox Consultation",
      mode: "Video Call",
      location: "Online",
      status: "Confirmed",
      notes: "Initial consultation for Panchakarma treatment"
    },
    {
      id: 3,
      doctor: "Dr. Rajesh Kumar",
      specialty: "Ayurvedic Physician",
      date: "2024-01-25",
      time: "11:00 AM", 
      type: "Initial Consultation",
      mode: "In-person",
      location: "Ayurveda Wellness Center, Mumbai",
      status: "Completed",
      notes: "First consultation - dosha analysis and diet planning"
    },
    {
      id: 4,
      doctor: "Dr. Priya Mehta",
      specialty: "Ayurvedic Nutritionist",
      date: "2024-03-01",
      time: "9:00 AM",
      type: "Nutrition Review",
      mode: "Phone Call", 
      location: "Phone Consultation",
      status: "Scheduled",
      notes: "Monthly nutrition check-in and meal plan adjustment"
    }
  ];

  const filteredAppointments = appointments.filter(appointment =>
    appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "default";
      case "Completed": return "secondary";
      case "Scheduled": return "outline";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed": return <CheckCircle className="w-4 h-4" />;
      case "Completed": return <CheckCircle className="w-4 h-4" />;
      case "Scheduled": return <Clock className="w-4 h-4" />;
      case "Cancelled": return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "Video Call": return <Video className="w-4 h-4" />;
      case "Phone Call": return <Phone className="w-4 h-4" />;
      case "In-person": return <MapPin className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const upcomingAppointments = filteredAppointments.filter(apt => 
    new Date(apt.date) >= new Date() && apt.status !== "Completed"
  );

  const pastAppointments = filteredAppointments.filter(apt => 
    new Date(apt.date) < new Date() || apt.status === "Completed"
  );

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-healing" />
                My Appointments
              </h1>
              <p className="text-muted-foreground">
                Manage your scheduled consultations with Ayurvedic practitioners.
              </p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Book Appointment
            </Button>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search appointments by doctor or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-healing" />
              Upcoming Appointments
            </h2>
            <div className="grid gap-4">
              {upcomingAppointments.map((appointment) => (
                <Card key={appointment.id} className="shadow-card hover:shadow-glow transition-smooth border-border/50">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-4 gap-6 items-start">
                      {/* Appointment Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-healing flex items-center justify-center flex-shrink-0">
                            <User className="w-6 h-6 text-healing-foreground" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-1">{appointment.doctor}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{appointment.specialty}</p>
                            <p className="text-sm font-medium text-foreground mb-2">{appointment.type}</p>
                            <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                          </div>
                        </div>
                      </div>

                      {/* Date & Time */}
                      <div>
                        <h4 className="font-medium text-foreground mb-3">Schedule</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{new Date(appointment.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {getModeIcon(appointment.mode)}
                            <span>{appointment.mode}</span>
                          </div>
                          {appointment.location && (
                            <div className="flex items-start gap-2 mt-2">
                              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                              <span className="text-xs">{appointment.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-3">
                        <Badge 
                          variant={getStatusColor(appointment.status)}
                          className="w-fit flex items-center gap-1"
                        >
                          {getStatusIcon(appointment.status)}
                          {appointment.status}
                        </Badge>
                        <div className="flex flex-col gap-2">
                          {appointment.mode === "Video Call" && (
                            <Button size="sm" variant="healing" className="w-full">
                              <Video className="w-3 h-3 mr-1" />
                              Join Video Call
                            </Button>
                          )}
                          <Button variant="outline" size="sm" className="w-full">
                            Reschedule
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Past Appointments */}
        {pastAppointments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-healing" />
              Past Appointments
            </h2>
            <div className="grid gap-4">
              {pastAppointments.map((appointment) => (
                <Card key={appointment.id} className="shadow-card border-border/50 opacity-80">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-4 gap-6 items-start">
                      {/* Appointment Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                            <User className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-1">{appointment.doctor}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{appointment.specialty}</p>
                            <p className="text-sm font-medium text-foreground mb-2">{appointment.type}</p>
                            <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                          </div>
                        </div>
                      </div>

                      {/* Date & Time */}
                      <div>
                        <h4 className="font-medium text-foreground mb-3">Schedule</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{new Date(appointment.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-3">
                        <Badge 
                          variant={getStatusColor(appointment.status)}
                          className="w-fit flex items-center gap-1"
                        >
                          {getStatusIcon(appointment.status)}
                          {appointment.status}
                        </Badge>
                        <div className="flex flex-col gap-2">
                          <Button variant="outline" size="sm" className="w-full">
                            <FileText className="w-3 h-3 mr-1" />
                            View Notes
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            Book Follow-up
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredAppointments.length === 0 && (
          <Card className="shadow-card border-border/50">
            <CardContent className="text-center py-12">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No appointments found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search criteria" : "You don't have any appointments scheduled yet"}
              </p>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Book Your First Appointment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;