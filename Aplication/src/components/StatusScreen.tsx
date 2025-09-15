import { ArrowLeft, X, Send, Eye } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { useState, useEffect } from "react";

const mockStories = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Que dia lindo! 🌿"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3NjQxNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Aventuras incríveis! 🏔️"
  }
];

const mockViews = [
  {
    id: 1,
    user: {
      name: "Ana Silva",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    time: "5 min atrás"
  },
  {
    id: 2,
    user: {
      name: "Carlos Santos",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    time: "10 min atrás"
  }
];

interface StatusScreenProps {
  onBack: () => void;
}

export function StatusScreen({ onBack }: StatusScreenProps) {
  const [currentStory, setCurrentStory] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showViews, setShowViews] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentStory < mockStories.length - 1) {
            setCurrentStory(currentStory + 1);
            return 0;
          } else {
            onBack();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [currentStory, onBack]);

  const handlePreviousStory = () => {
    if (currentStory > 0) {
      setCurrentStory(currentStory - 1);
      setProgress(0);
    }
  };

  const handleNextStory = () => {
    if (currentStory < mockStories.length - 1) {
      setCurrentStory(currentStory + 1);
      setProgress(0);
    } else {
      onBack();
    }
  };

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Story Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={mockStories[currentStory].image}
          alt="Story"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-50">
        {mockStories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <Progress
              value={
                index < currentStory ? 100 : 
                index === currentStory ? progress : 0
              }
              className="h-full bg-transparent"
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-12 left-4 right-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full p-0.5">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <span className="text-xs font-medium">Eu</span>
            </div>
          </div>
          <div>
            <p className="text-white font-medium text-sm">Meu Status</p>
            <p className="text-white/70 text-xs">Agora</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={() => setShowViews(!showViews)}
          >
            <Eye size={20} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={onBack}
          >
            <X size={20} />
          </Button>
        </div>
      </div>

      {/* Navigation Areas */}
      <div className="absolute inset-0 flex z-30">
        <div className="flex-1" onClick={handlePreviousStory} />
        <div className="flex-1" onClick={handleNextStory} />
      </div>

      {/* Caption */}
      {mockStories[currentStory].caption && (
        <div className="absolute bottom-20 left-4 right-4 z-40">
          <p className="text-white text-sm bg-black/50 px-3 py-2 rounded-full">
            {mockStories[currentStory].caption}
          </p>
        </div>
      )}

      {/* Views Panel */}
      {showViews && (
        <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl z-50 max-h-96 overflow-hidden">
          <div className="p-4">
            <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
            <h3 className="font-medium mb-4">Visualizações ({mockViews.length})</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {mockViews.map((view) => (
                <div key={view.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={view.user.avatar}
                      alt={view.user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{view.user.name}</p>
                    <p className="text-xs text-muted-foreground">{view.time}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Send size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}