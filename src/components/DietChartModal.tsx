import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  User, 
  Target, 
  Calendar,
  Plus,
  Minus,
  Utensils,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DietChartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DietChartModal = ({ isOpen, onClose }: DietChartModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    patientId: "",
    planName: "",
    duration: "",
    targetCalories: "",
    mealsPerDay: "3",
    focusAreas: [] as string[],
    notes: "",
    restrictions: ""
  });

  const [meals, setMeals] = useState([
    { name: "Breakfast", time: "07:00", foods: [] as string[] },
    { name: "Lunch", time: "12:30", foods: [] as string[] },
    { name: "Dinner", time: "19:00", foods: [] as string[] }
  ]);

  const patients = [
    { id: "1", name: "Priya Sharma", dosha: "Vata-Pitta" },
    { id: "2", name: "Rajesh Kumar", dosha: "Kapha-Vata" },
    { id: "3", name: "Anita Reddy", dosha: "Kapha" }
  ];

  const focusOptions = [
    "Weight Management",
    "Digestive Health", 
    "Inflammation Reduction",
    "Energy Enhancement",
    "Stress Relief",
    "Immunity Boost",
    "Detoxification",
    "Dosha Balance"
  ];

  const foodSuggestions = [
    "Basmati Rice (1 cup)",
    "Quinoa Salad (1 bowl)",
    "Steamed Vegetables (1 cup)",
    "Turmeric Milk (1 glass)",
    "Kitchari (1 bowl)",
    "Fresh Fruit Salad (1 cup)",
    "Herbal Tea (1 cup)",
    "Whole Wheat Chapati (2 pieces)",
    "Dal (1 cup)",
    "Ghee (1 tsp)"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Diet Chart Created Successfully",
      description: `${formData.planName} has been created and assigned to the patient.`,
    });
    
    onClose();
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleFocusArea = (area: string) => {
    setFormData(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(area) 
        ? prev.focusAreas.filter(f => f !== area)
        : [...prev.focusAreas, area]
    }));
  };

  const addMeal = () => {
    setMeals(prev => [...prev, { name: `Meal ${prev.length + 1}`, time: "15:00", foods: [] }]);
  };

  const removeMeal = (index: number) => {
    if (meals.length > 1) {
      setMeals(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateMeal = (index: number, field: string, value: string) => {
    setMeals(prev => prev.map((meal, i) => 
      i === index ? { ...meal, [field]: value } : meal
    ));
  };

  const addFoodToMeal = (mealIndex: number, food: string) => {
    setMeals(prev => prev.map((meal, i) => 
      i === mealIndex ? { ...meal, foods: [...meal.foods, food] } : meal
    ));
  };

  const removeFoodFromMeal = (mealIndex: number, foodIndex: number) => {
    setMeals(prev => prev.map((meal, i) => 
      i === mealIndex ? { ...meal, foods: meal.foods.filter((_, fi) => fi !== foodIndex) } : meal
    ));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 rounded-lg bg-gradient-warm flex items-center justify-center">
              <FileText className="w-6 h-6 text-accent-foreground" />
            </div>
            Create New Diet Chart
          </DialogTitle>
          <DialogDescription>
            Design a personalized Ayurvedic diet plan with balanced nutrition and traditional wisdom.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="w-5 h-5" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Select Patient *</Label>
                  <Select value={formData.patientId} onValueChange={(value) => handleInputChange("patientId", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map(patient => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - {patient.dosha}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="planName">Diet Plan Name *</Label>
                  <Input
                    id="planName"
                    value={formData.planName}
                    onChange={(e) => handleInputChange("planName", e.target.value)}
                    placeholder="e.g., Anti-Inflammatory Protocol"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Duration
                  </Label>
                  <Select value={formData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-week">1 Week</SelectItem>
                      <SelectItem value="2-weeks">2 Weeks</SelectItem>
                      <SelectItem value="4-weeks">4 Weeks</SelectItem>
                      <SelectItem value="6-weeks">6 Weeks</SelectItem>
                      <SelectItem value="8-weeks">8 Weeks</SelectItem>
                      <SelectItem value="12-weeks">12 Weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="calories">Target Calories/Day</Label>
                  <Input
                    id="calories"
                    type="number"
                    value={formData.targetCalories}
                    onChange={(e) => handleInputChange("targetCalories", e.target.value)}
                    placeholder="1800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meals">Meals per Day</Label>
                  <Select value={formData.mealsPerDay} onValueChange={(value) => handleInputChange("mealsPerDay", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2 Meals</SelectItem>
                      <SelectItem value="3">3 Meals</SelectItem>
                      <SelectItem value="4">4 Meals</SelectItem>
                      <SelectItem value="5">5 Meals</SelectItem>
                      <SelectItem value="6">6 Meals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Focus Areas */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="w-5 h-5" />
                Focus Areas & Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium mb-3 block">Select Focus Areas:</Label>
                <div className="flex flex-wrap gap-2">
                  {focusOptions.map(option => (
                    <Badge
                      key={option}
                      variant={formData.focusAreas.includes(option) ? "default" : "outline"}
                      className="cursor-pointer transition-smooth hover:scale-105"
                      onClick={() => toggleFocusArea(option)}
                    >
                      {option}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="restrictions">Dietary Restrictions</Label>
                  <Textarea
                    id="restrictions"
                    value={formData.restrictions}
                    onChange={(e) => handleInputChange("restrictions", e.target.value)}
                    placeholder="Allergies, food intolerances, cultural preferences..."
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Special instructions, preferences, medical considerations..."
                    rows={2}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Meal Planning */}
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Utensils className="w-5 h-5" />
                Daily Meal Plan
              </CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={addMeal}>
                <Plus className="w-4 h-4 mr-1" />
                Add Meal
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {meals.map((meal, mealIndex) => (
                <div key={mealIndex} className="p-4 border border-border rounded-lg space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 grid md:grid-cols-2 gap-3">
                      <Input
                        value={meal.name}
                        onChange={(e) => updateMeal(mealIndex, "name", e.target.value)}
                        placeholder="Meal name"
                      />
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <Input
                          type="time"
                          value={meal.time}
                          onChange={(e) => updateMeal(mealIndex, "time", e.target.value)}
                        />
                      </div>
                    </div>
                    {meals.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeMeal(mealIndex)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm">Food Items:</Label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {meal.foods.map((food, foodIndex) => (
                        <Badge key={foodIndex} variant="secondary" className="flex items-center gap-1">
                          {food}
                          <button
                            type="button"
                            onClick={() => removeFoodFromMeal(mealIndex, foodIndex)}
                            className="ml-1 hover:text-destructive"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <Select onValueChange={(value) => addFoodToMeal(mealIndex, value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Add food items..." />
                      </SelectTrigger>
                      <SelectContent>
                        {foodSuggestions.map(food => (
                          <SelectItem key={food} value={food}>
                            {food}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="healing">
              Create Diet Chart
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DietChartModal;