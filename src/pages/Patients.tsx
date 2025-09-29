import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import PatientModal from "@/components/PatientModal";
import { 
  Users, 
  Search, 
  Filter,
  Plus,
  Heart,
  Calendar,
  Phone,
  Mail,
  FileText,
  Eye,
  Edit
} from "lucide-react";

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: "add" as "add" | "edit" | "view",
    patient: null as any
  });

  const patients = [
    {
      id: 1,
      name: "Priya Sharma",
      age: 34,
      gender: "Female",
      phone: "+91 98765 43210", 
      email: "priya.sharma@email.com",
      condition: "Digestive Issues",
      dosha: "Vata-Pitta",
      lastVisit: "2024-01-20",
      status: "Active",
      dietPlan: "Anti-Inflammatory"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male", 
      phone: "+91 87654 32109",
      email: "rajesh.kumar@email.com",
      condition: "Metabolic Balance",
      dosha: "Kapha-Vata", 
      lastVisit: "2024-01-15",
      status: "Follow-up",
      dietPlan: "Weight Management"
    },
    {
      id: 3,
      name: "Anita Reddy",
      age: 28,
      gender: "Female",
      phone: "+91 76543 21098",
      email: "anita.reddy@email.com", 
      condition: "Weight Management",
      dosha: "Kapha",
      lastVisit: "2024-01-18",
      status: "Active",
      dietPlan: "Kapha Balancing"
    },
    {
      id: 4,
      name: "Dr. Vijay Patel",
      age: 52,
      gender: "Male",
      phone: "+91 65432 10987",
      email: "vijay.patel@email.com",
      condition: "Stress Management", 
      dosha: "Vata",
      lastVisit: "2024-01-12",
      status: "Inactive",
      dietPlan: "Stress Relief"
    }
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (mode: "add" | "edit" | "view", patient?: any) => {
    setModalState({ isOpen: true, mode, patient: patient || null });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, mode: "add", patient: null });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <Users className="w-8 h-8 text-healing" />
                Patient Management
              </h1>
              <p className="text-muted-foreground">
                Manage patient profiles, track progress, and maintain comprehensive health records.
              </p>
            </div>
            <Button className="flex items-center gap-2" onClick={() => openModal("add")}>
              <Plus className="w-4 h-4" />
              Add New Patient
            </Button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search patients by name or condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>
        </div>

        {/* Patients Grid */}
        <div className="grid gap-6">
          {filteredPatients.map((patient) => (
            <Card key={patient.id} className="shadow-card hover:shadow-glow transition-smooth border-border/50">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-4 gap-6 items-start">
                  {/* Patient Info */}
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-healing flex items-center justify-center flex-shrink-0">
                        <Heart className="w-6 h-6 text-healing-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-1">{patient.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span>{patient.age} years • {patient.gender}</span>
                          <Badge variant="outline">{patient.dosha}</Badge>
                        </div>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3" />
                            <span>{patient.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            <span>{patient.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Medical Info */}
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Medical Information</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Condition:</span>
                        <p className="font-medium">{patient.condition}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Diet Plan:</span>
                        <p className="font-medium">{patient.dietPlan}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Last Visit:</span>
                        <span>{new Date(patient.lastVisit).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3">
                    <Badge 
                      variant={
                        patient.status === "Active" ? "default" : 
                        patient.status === "Follow-up" ? "secondary" : 
                        "outline"
                      }
                      className="w-fit"
                    >
                      {patient.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => openModal("view", patient)}>
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => openModal("edit", patient)}>
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                    <Button size="sm" variant="healing" className="w-full">
                      <FileText className="w-3 h-3 mr-1" />
                      Diet Chart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPatients.length === 0 && (
          <Card className="shadow-card border-border/50">
            <CardContent className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No patients found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search criteria" : "Start by adding your first patient"}
              </p>
              <Button onClick={() => openModal("add")}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Patient
              </Button>
            </CardContent>
          </Card>
        )}

        <PatientModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          mode={modalState.mode}
          patient={modalState.patient}
        />
      </div>
    </div>
  );
};

export default Patients;