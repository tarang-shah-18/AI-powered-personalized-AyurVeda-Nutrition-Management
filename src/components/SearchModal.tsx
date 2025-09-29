import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Users, 
  Database, 
  FileText,
  Leaf,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Mock search data
  const searchData = [
    { type: "patient", title: "Priya Sharma", subtitle: "Vata-Pitta • Digestive Issues", path: "/patients" },
    { type: "patient", title: "Rajesh Kumar", subtitle: "Kapha-Vata • Weight Management", path: "/patients" },
    { type: "food", title: "Turmeric (Haldi)", subtitle: "Spices • Anti-inflammatory", path: "/food-database" },
    { type: "food", title: "Basmati Rice", subtitle: "Grains • Easy digestion", path: "/food-database" },
    { type: "diet", title: "Anti-Inflammatory Protocol", subtitle: "Priya Sharma • 4 weeks", path: "/diet-charts" },
    { type: "diet", title: "Kapha Weight Management", subtitle: "Rajesh Kumar • 6 weeks", path: "/diet-charts" },
  ];

  const filteredResults = query.length > 1 
    ? searchData.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const getIcon = (type: string) => {
    switch (type) {
      case "patient": return <Users className="w-4 h-4 text-healing" />;
      case "food": return <Database className="w-4 h-4 text-primary" />;
      case "diet": return <FileText className="w-4 h-4 text-accent-warm" />;
      default: return <Leaf className="w-4 h-4" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "patient": return "bg-healing/20 text-healing";
      case "food": return "bg-primary/20 text-primary";
      case "diet": return "bg-accent-warm/20 text-accent-warm";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const handleResultClick = (item: any) => {
    navigate(item.path);
    onClose();
    setQuery("");
  };

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Global Search
          </DialogTitle>
          <DialogDescription>
            Search across patients, foods, and diet charts
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search..."
              className="pl-10 text-base"
              autoFocus
            />
          </div>

          {query.length > 1 && (
            <div className="max-h-64 overflow-y-auto space-y-2">
              {filteredResults.length > 0 ? (
                filteredResults.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleResultClick(item)}
                    className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/50 cursor-pointer transition-smooth group"
                  >
                    <div className="flex items-center gap-3">
                      {getIcon(item.type)}
                      <div>
                        <h4 className="font-medium text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getBadgeColor(item.type)}>
                        {item.type}
                      </Badge>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No results found for "{query}"</p>
                </div>
              )}
            </div>
          )}

          {query.length <= 1 && (
            <div className="text-center py-8">
              <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Start typing to search...</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchModal;