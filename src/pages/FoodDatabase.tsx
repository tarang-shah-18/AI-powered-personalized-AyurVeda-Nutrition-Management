import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import FoodDetailModal from "@/components/FoodDetailModal";
import { 
  Database, 
  Search, 
  Filter,
  Leaf,
  Thermometer,
  Clock,
  Utensils,
  Star
} from "lucide-react";

const FoodDatabase = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const foodCategories = [
    { name: "Grains & Cereals", count: 245, color: "bg-accent-warm/10 text-accent-warm" },
    { name: "Vegetables", count: 180, color: "bg-healing/10 text-healing" },
    { name: "Fruits", count: 125, color: "bg-primary/10 text-primary" },
    { name: "Legumes & Pulses", count: 95, color: "bg-accent/10 text-accent-foreground" },
    { name: "Dairy Products", count: 65, color: "bg-muted text-muted-foreground" },
    { name: "Spices & Herbs", count: 150, color: "bg-destructive/10 text-destructive" }
  ];

  const foodItems = [
    {
      id: 1,
      name: "Basmati Rice",
      category: "Grains",
      calories: 350,
      properties: {
        taste: "Sweet",
        potency: "Cool",
        effect: "Sweet",
        digestibility: "Easy"
      },
      doshaEffect: {
        vata: "Balances",
        pitta: "Balances", 
        kapha: "Increases"
      },
      nutritionalData: {
        protein: 7.4,
        carbs: 78.2,
        fat: 0.7,
        fiber: 1.3
      },
      ayurvedicUses: ["Strength building", "Easy digestion", "Post-illness recovery"]
    },
    {
      id: 2,
      name: "Turmeric (Haldi)",
      category: "Spices",
      calories: 354,
      properties: {
        taste: "Bitter, Pungent",
        potency: "Hot",
        effect: "Pungent", 
        digestibility: "Moderate"
      },
      doshaEffect: {
        vata: "Balances",
        pitta: "Increases",
        kapha: "Decreases"
      },
      nutritionalData: {
        protein: 7.8,
        carbs: 64.9,
        fat: 9.9,
        fiber: 21.1
      },
      ayurvedicUses: ["Anti-inflammatory", "Blood purification", "Wound healing"]
    },
    {
      id: 3,
      name: "Spinach (Palak)",
      category: "Vegetables",
      calories: 23,
      properties: {
        taste: "Sweet, Astringent",
        potency: "Cool",
        effect: "Sweet",
        digestibility: "Easy"
      },
      doshaEffect: {
        vata: "Increases",
        pitta: "Decreases",
        kapha: "Balances"
      },
      nutritionalData: {
        protein: 2.9,
        carbs: 3.6,
        fat: 0.4,
        fiber: 2.2
      },
      ayurvedicUses: ["Blood building", "Eye health", "Anemia prevention"]
    }
  ];

  const filteredFoods = foodItems.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.properties.taste.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === "all" || 
      food.category.toLowerCase().includes(activeCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  const openFoodModal = (food: any) => {
    setSelectedFood(food);
  };

  const closeFoodModal = () => {
    setSelectedFood(null);
  };

  const getTasteBadgeColor = (taste: string) => {
    const colors: { [key: string]: string } = {
      "Sweet": "bg-healing/20 text-healing",
      "Sour": "bg-accent-warm/20 text-accent-warm", 
      "Salty": "bg-primary/20 text-primary",
      "Pungent": "bg-destructive/20 text-destructive",
      "Bitter": "bg-muted/20 text-muted-foreground",
      "Astringent": "bg-accent/20 text-accent-foreground"
    };
    
    if (taste.includes(",")) {
      return "bg-gradient-warm/20 text-accent-foreground";
    }
    
    return colors[taste] || "bg-muted/20 text-muted-foreground";
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                <Database className="w-8 h-8 text-primary" />
                Ayurvedic Food Database
              </h1>
              <p className="text-muted-foreground">
                Comprehensive database of 8,000+ foods with Ayurvedic properties and nutritional analysis.
              </p>
            </div>
            <Button className="flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              Add New Food
            </Button>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search foods by name, category, or properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Advanced Filter
            </Button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card 
            className={`shadow-card hover:shadow-glow transition-smooth cursor-pointer border-border/50 ${
              activeCategory === "all" ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setActiveCategory("all")}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-foreground text-sm mb-1">All Foods</h3>
              <p className="text-xs text-muted-foreground">{foodItems.length} items</p>
            </CardContent>
          </Card>
          {foodCategories.map((category, index) => (
            <Card 
              key={index} 
              className={`shadow-card hover:shadow-glow transition-smooth cursor-pointer border-border/50 ${
                activeCategory === category.name ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mx-auto mb-3`}>
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-muted-foreground">{category.count} items</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Food Items Grid */}
        <div className="grid gap-6">
          {filteredFoods.map((food) => (
            <Card 
              key={food.id} 
              className="shadow-card hover:shadow-glow transition-smooth border-border/50 cursor-pointer"
              onClick={() => openFoodModal(food)}
            >
              <CardContent className="p-6">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Basic Info */}
                  <div>
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{food.name}</h3>
                        <Badge variant="outline" className="text-xs">{food.category}</Badge>
                      </div>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground mb-1">Calories per 100g</p>
                      <p className="text-xl font-bold text-foreground">{food.calories}</p>
                    </div>
                  </div>

                  {/* Ayurvedic Properties */}
                  <div>
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4 text-accent-warm" />
                      Ayurvedic Properties
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Taste (Rasa):</span>
                        <Badge className={`text-xs ${getTasteBadgeColor(food.properties.taste)}`}>
                          {food.properties.taste}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Potency:</span>
                        <div className="flex items-center gap-1">
                          <Thermometer className="w-3 h-3" />
                          <span className={food.properties.potency === "Hot" ? "text-destructive" : "text-primary"}>
                            {food.properties.potency}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Digestibility:</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{food.properties.digestibility}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dosha Effects */}
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Dosha Effects</h4>
                    <div className="space-y-2">
                      {Object.entries(food.doshaEffect).map(([dosha, effect]) => (
                        <div key={dosha} className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground capitalize">{dosha}:</span>
                          <Badge 
                            variant={
                              effect === "Balances" ? "default" :
                              effect === "Increases" ? "destructive" : "secondary"
                            }
                            className="text-xs"
                          >
                            {effect}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nutritional Data */}
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Nutritional Data</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-center p-2 rounded bg-muted/20">
                        <p className="text-muted-foreground text-xs">Protein</p>
                        <p className="font-semibold">{food.nutritionalData.protein}g</p>
                      </div>
                      <div className="text-center p-2 rounded bg-muted/20">
                        <p className="text-muted-foreground text-xs">Carbs</p>
                        <p className="font-semibold">{food.nutritionalData.carbs}g</p>
                      </div>
                      <div className="text-center p-2 rounded bg-muted/20">
                        <p className="text-muted-foreground text-xs">Fat</p>
                        <p className="font-semibold">{food.nutritionalData.fat}g</p>
                      </div>
                      <div className="text-center p-2 rounded bg-muted/20">
                        <p className="text-muted-foreground text-xs">Fiber</p>
                        <p className="font-semibold">{food.nutritionalData.fiber}g</p>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <h5 className="text-xs font-medium text-muted-foreground mb-2">Ayurvedic Uses:</h5>
                      <div className="flex flex-wrap gap-1">
                        {food.ayurvedicUses.map((use, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {use}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredFoods.length === 0 && (
          <Card className="shadow-card border-border/50">
            <CardContent className="text-center py-12">
              <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No foods found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or explore different categories
              </p>
              <Button>
                <Leaf className="w-4 h-4 mr-2" />
                Browse All Categories
              </Button>
            </CardContent>
          </Card>
        )}

        <FoodDetailModal
          isOpen={!!selectedFood}
          onClose={closeFoodModal}
          food={selectedFood}
        />
      </div>
    </div>
  );
};

export default FoodDatabase;