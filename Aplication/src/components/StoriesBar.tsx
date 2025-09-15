import { Plus } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Avatar } from "./ui/avatar";

const mockStories = [
  {
    id: 1,
    user: {
      name: "Seu story",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    isOwn: true
  },
  {
    id: 2,
    user: {
      name: "Ana",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    hasStory: true
  },
  {
    id: 3,
    user: {
      name: "Carlos",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    hasStory: true
  },
  {
    id: 4,
    user: {
      name: "Maria",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    hasStory: true
  },
  {
    id: 5,
    user: {
      name: "João",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    hasStory: true
  }
];

interface StoriesBarProps {
  onStoriesClick: () => void;
}

export function StoriesBar({ onStoriesClick }: StoriesBarProps) {
  return (
    <div className="px-4 py-3 border-b border-border">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {mockStories.map((story) => (
          <div
            key={story.id}
            className="flex flex-col items-center gap-1 min-w-0 cursor-pointer"
            onClick={story.isOwn ? onStoriesClick : undefined}
          >
            <div
              className={`relative ${
                story.hasStory && !story.isOwn
                  ? "p-0.5 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full"
                  : ""
              }`}
            >
              <Avatar className="w-16 h-16 border-2 border-background">
                <ImageWithFallback
                  src={story.user.avatar}
                  alt={story.user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </Avatar>
              {story.isOwn && (
                <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1">
                  <Plus size={12} />
                </div>
              )}
            </div>
            <p className="text-xs text-center truncate w-16">{story.user.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}