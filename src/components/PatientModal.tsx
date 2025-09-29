import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Heart, User, Calendar, Phone, Mail, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "add" | "edit" | "view";
  patient?: any;
}

const PatientModal = ({ isOpen, onClose, mode, patient }: PatientModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: patient?.name || "",
    age: patient?.age || "",
    gender: patient?.gender || "",
    phone: patient?.phone || "",
    email: patient?.email || "",
    condition: patient?.condition || "",
    dosha: patient?.dosha || "",
    dietPlan: patient?.dietPlan || "",
    medicalHistory: patient?.medicalHistory || "",
    allergies: patient?.allergies || "",
    lifestyle: patient?.lifestyle || ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === "add") {
      toast({
        title: "Patient Added Successfully",
        description: `${formData.name} has been added to your patient database.`,
      });
    } else if (mode === "edit") {
      toast({
        title: "Patient Updated",
        description: `${formData.name}'s information has been updated.`,
      });
    }
    
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isReadOnly = mode === "view";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 rounded-full bg-gradient-healing flex items-center justify-center">
              <Heart className="w-5 h-5 text-healing-foreground" />
            </div>
            {mode === "add" && "Add New Patient"}
            {mode === "edit" && `Edit ${patient?.name}`}
            {mode === "view" && `Patient Details - ${patient?.name}`}
          </DialogTitle>
          <DialogDescription>
            {mode === "add" && "Enter patient information to create a new profile with Ayurvedic constitution tracking."}
            {mode === "edit" && "Update patient information and medical details."}
            {mode === "view" && "Complete patient profile with Ayurvedic constitution and medical history."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter patient's full name"
                required
                readOnly={isReadOnly}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  placeholder="Age"
                  required
                  readOnly={isReadOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)} disabled={isReadOnly}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                readOnly={isReadOnly}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="patient@example.com"
                readOnly={isReadOnly}
              />
            </div>
          </div>

          {/* Ayurvedic Information */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dosha">Ayurvedic Constitution (Dosha) *</Label>
              <Select value={formData.dosha} onValueChange={(value) => handleInputChange("dosha", value)} disabled={isReadOnly}>
                <SelectTrigger>
                  <SelectValue placeholder="Select constitution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vata">Vata</SelectItem>
                  <SelectItem value="pitta">Pitta</SelectItem>
                  <SelectItem value="kapha">Kapha</SelectItem>
                  <SelectItem value="vata-pitta">Vata-Pitta</SelectItem>
                  <SelectItem value="pitta-kapha">Pitta-Kapha</SelectItem>
                  <SelectItem value="kapha-vata">Kapha-Vata</SelectItem>
                  <SelectItem value="tridosha">Tridosha</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="condition">Primary Condition/Concern</Label>
              <Input
                id="condition"
                value={formData.condition}
                onChange={(e) => handleInputChange("condition", e.target.value)}
                placeholder="e.g., Digestive Issues, Weight Management"
                readOnly={isReadOnly}
              />
            </div>
          </div>

          {/* Medical History */}
          <div className="space-y-2">
            <Label htmlFor="medicalHistory" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Medical History
            </Label>
            <Textarea
              id="medicalHistory"
              value={formData.medicalHistory}
              onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
              placeholder="Previous conditions, surgeries, chronic illnesses..."
              rows={3}
              readOnly={isReadOnly}
            />
          </div>

          {/* Allergies and Lifestyle */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => handleInputChange("allergies", e.target.value)}
                placeholder="Food allergies, drug allergies..."
                rows={2}
                readOnly={isReadOnly}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lifestyle">Lifestyle Factors</Label>
              <Textarea
                id="lifestyle"
                value={formData.lifestyle}
                onChange={(e) => handleInputChange("lifestyle", e.target.value)}
                placeholder="Exercise routine, sleep pattern, stress levels..."
                rows={2}
                readOnly={isReadOnly}
              />
            </div>
          </div>

          {/* Current Diet Plan */}
          {mode !== "add" && (
            <div className="space-y-2">
              <Label htmlFor="dietPlan">Current Diet Plan</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="dietPlan"
                  value={formData.dietPlan}
                  onChange={(e) => handleInputChange("dietPlan", e.target.value)}
                  placeholder="Current diet protocol"
                  readOnly={isReadOnly}
                />
                {formData.dietPlan && (
                  <Badge variant="outline">Active</Badge>
                )}
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              {mode === "view" ? "Close" : "Cancel"}
            </Button>
            {mode !== "view" && (
              <Button type="submit" variant="healing">
                {mode === "add" ? "Add Patient" : "Update Patient"}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PatientModal;