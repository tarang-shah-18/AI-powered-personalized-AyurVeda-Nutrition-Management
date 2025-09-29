import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  User, 
  Phone, 
  Mail,
  Calendar,
  Heart,
  Edit,
  Save,
  X,
  Activity,
  Droplets,
  Scale,
  Clock
} from "lucide-react";

const MyProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "Priya Sharma",
    age: 34,
    gender: "Female",
    phone: "+91 98765 43210",
    email: "priya.sharma@email.com",
    address: "123 Main Street, Mumbai, Maharashtra",
    emergencyContact: "+91 87654 32109",
    dosha: "Vata-Pitta",
    condition: "Digestive Issues",
    allergies: "None",
    medications: "Triphala tablets (evening)",
    dietaryRestrictions: "Vegetarian, No dairy after 6 PM",
    healthGoals: "Improve digestion, maintain weight, reduce stress",
    notes: "Prefers warm foods, sensitive to spicy foods"
  });

  const healthMetrics = [
    { label: "Current Weight", value: "65 kg", icon: Scale, change: "-2 kg" },
    { label: "BMI", value: "22.4", icon: Activity, change: "Normal" },
    { label: "Water Intake", value: "6-8 glasses/day", icon: Droplets, change: "Good" },
    { label: "Sleep Duration", value: "7-8 hours", icon: Clock, change: "Optimal" }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset form data to original values
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <User className="w-8 h-8 text-healing" />
                My Profile
              </h1>
              <p className="text-muted-foreground">
                Manage your personal information and health details.
              </p>
            </div>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                  <Button variant="default" onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Picture & Basic Info */}
          <div className="space-y-6">
            {/* Profile Picture */}
            <Card className="shadow-card border-border/50">
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-healing flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-healing-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{formData.name}</h3>
                <p className="text-muted-foreground mb-2">{formData.age} years • {formData.gender}</p>
                <div className="flex justify-center gap-2 mb-4">
                  <Badge variant="outline">{formData.dosha}</Badge>
                  <Badge variant="default">{formData.condition}</Badge>
                </div>
                {isEditing && (
                  <Button variant="outline" size="sm" className="w-full">
                    Change Photo
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Health Metrics */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-healing" />
                  Health Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {healthMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <metric.icon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{metric.label}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{metric.value}</p>
                        <p className="text-xs text-muted-foreground">{metric.change}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Your basic personal and contact details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.name}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    {isEditing ? (
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.age} years</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {isEditing ? (
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                      ) : (
                        <span className="text-foreground">{formData.phone}</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                        />
                      ) : (
                        <span className="text-foreground">{formData.email}</span>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    {isEditing ? (
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        rows={2}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.address}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="emergency">Emergency Contact</Label>
                    {isEditing ? (
                      <Input
                        id="emergency"
                        value={formData.emergencyContact}
                        onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.emergencyContact}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Health Information */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-healing" />
                  Health Information
                </CardTitle>
                <CardDescription>Your medical history and health details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dosha">Dosha Type</Label>
                      {isEditing ? (
                        <Input
                          id="dosha"
                          value={formData.dosha}
                          onChange={(e) => handleInputChange('dosha', e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 text-foreground">{formData.dosha}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="condition">Primary Condition</Label>
                      {isEditing ? (
                        <Input
                          id="condition"
                          value={formData.condition}
                          onChange={(e) => handleInputChange('condition', e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 text-foreground">{formData.condition}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="allergies">Allergies</Label>
                    {isEditing ? (
                      <Textarea
                        id="allergies"
                        value={formData.allergies}
                        onChange={(e) => handleInputChange('allergies', e.target.value)}
                        rows={2}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.allergies}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="medications">Current Medications</Label>
                    {isEditing ? (
                      <Textarea
                        id="medications"
                        value={formData.medications}
                        onChange={(e) => handleInputChange('medications', e.target.value)}
                        rows={2}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.medications}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="dietary">Dietary Restrictions</Label>
                    {isEditing ? (
                      <Textarea
                        id="dietary"
                        value={formData.dietaryRestrictions}
                        onChange={(e) => handleInputChange('dietaryRestrictions', e.target.value)}
                        rows={2}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.dietaryRestrictions}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="goals">Health Goals</Label>
                    {isEditing ? (
                      <Textarea
                        id="goals"
                        value={formData.healthGoals}
                        onChange={(e) => handleInputChange('healthGoals', e.target.value)}
                        rows={3}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.healthGoals}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    {isEditing ? (
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        rows={3}
                      />
                    ) : (
                      <p className="mt-1 text-foreground">{formData.notes}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;