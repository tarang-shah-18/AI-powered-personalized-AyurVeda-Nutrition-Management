import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Leaf, 
  Star, 
  Thermometer, 
  Clock, 
  Target,
  TrendingUp,
  Info,
  BookOpen
} from "lucide-react";

interface FoodDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  food: any;
}

const FoodDetailModal = ({ isOpen, onClose, food }: FoodDetailModalProps) => {
  if (!food) return null;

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

  const getDoshaColor = (effect: string) => {
    switch (effect) {
      case "Balances": return "text-healing";
      case "Increases": return "text-destructive";
      case "Decreases": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            {food.name}
          </DialogTitle>
          <DialogDescription>
            Comprehensive Ayurvedic and nutritional analysis for {food.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Info Card */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Info className="w-5 h-5 text-primary" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/20 rounded-lg">
                  <p className="text-2xl font-bold text-foreground">{food.calories}</p>
                  <p className="text-sm text-muted-foreground">Calories per 100g</p>
                </div>
                <div className="text-center p-4 bg-muted/20 rounded-lg">
                  <Badge variant="outline" className="mb-2">{food.category}</Badge>
                  <p className="text-sm text-muted-foreground">Food Category</p>
                </div>
                <div className="text-center p-4 bg-muted/20 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{food.properties.digestibility}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Digestibility</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ayurvedic Properties */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Star className="w-5 h-5 text-accent-warm" />
                Ayurvedic Properties (Guna)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">Taste (Rasa):</span>
                    <Badge className={getTasteBadgeColor(food.properties.taste)}>
                      {food.properties.taste}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">Potency (Virya):</span>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4" />
                      <Badge className={food.properties.potency === "Hot" ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"}>
                        {food.properties.potency}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">Post-digestive Effect (Vipaka):</span>
                    <Badge variant="outline">{food.properties.effect}</Badge>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Effects on Doshas
                  </h4>
                  <div className="space-y-3">
                {Object.entries(food.doshaEffect).map(([dosha, effect]) => (
                      <div key={dosha} className="flex justify-between items-center p-3 rounded-lg border border-border/50">
                        <span className="font-medium capitalize text-foreground">{dosha}:</span>
                        <Badge 
                          variant={(effect as string) === "Balances" ? "default" : (effect as string) === "Increases" ? "destructive" : "secondary"}
                          className="flex items-center gap-1"
                        >
                          {(effect as string) === "Increases" && <TrendingUp className="w-3 h-3" />}
                          {effect as string}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nutritional Analysis */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-healing" />
                Nutritional Analysis (per 100g)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(food.nutritionalData).map(([nutrient, value]) => (
                  <div key={nutrient} className="text-center p-4 bg-gradient-subtle rounded-lg border border-border/20">
                    <p className="text-xl font-bold text-foreground">{value as number}g</p>
                    <p className="text-sm text-muted-foreground capitalize">{nutrient}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ayurvedic Uses */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="w-5 h-5 text-accent-warm" />
                Traditional Ayurvedic Uses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {food.ayurvedicUses.map((use: string, index: number) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-healing/5 border border-healing/20">
                    <div className="w-2 h-2 rounded-full bg-healing"></div>
                    <span className="text-foreground">{use}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="bg-gradient-warm/10 border-accent-warm/20">
            <CardContent className="p-6">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-accent-warm" />
                Ayurvedic Recommendations
              </h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-foreground mb-1">Best for:</p>
                  <p className="text-muted-foreground">
                    {food.doshaEffect.vata === "Balances" && "Vata constitution, "}
                    {food.doshaEffect.pitta === "Balances" && "Pitta constitution, "}
                    {food.doshaEffect.kapha === "Balances" && "Kapha constitution"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Ideal timing:</p>
                  <p className="text-muted-foreground">
                    {food.properties.digestibility === "Easy" ? "Suitable for any time" : 
                     food.properties.digestibility === "Moderate" ? "Best during daytime" : 
                     "Best consumed during main meals"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="healing">
            Add to Diet Plan
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FoodDetailModal;