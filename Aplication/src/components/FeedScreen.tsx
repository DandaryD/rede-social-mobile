import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { StoriesBar } from "./StoriesBar";

const mockPosts = [
  {
    id: 1,
    user: {
      name: "Ana Silva",
      username: "anasilva",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    image: "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Que dia lindo para estar na natureza! 🌿✨",
    likes: 142,
    comments: 23,
    timeAgo: "2h"
  },
  {
    id: 2,
    user: {
      name: "Carlos Santos",
      username: "carlosantos",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    image: "https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzU3NjQ1NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Começando o dia com o melhor café da cidade ☕",
    likes: 89,
    comments: 12,
    timeAgo: "4h"
  },
  {
    id: 3,
    user: {
      name: "Mariana Costa",
      username: "marianac",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    image: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3NjQxNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Aventuras incríveis aguardam! 🏔️ #viagem #aventura",
    likes: 203,
    comments: 45,
    timeAgo: "6h"
  }
];

interface FeedScreenProps {
  onStoriesClick: () => void;
}

export function FeedScreen({ onStoriesClick }: FeedScreenProps) {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-border z-40 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-semibold">Social</h1>
          <Button variant="ghost" size="icon">
            <Send size={24} />
          </Button>
        </div>
      </header>

      {/* Stories */}
      <StoriesBar onStoriesClick={onStoriesClick} />

      {/* Feed */}
      <div className="flex-1 pb-20">
        {mockPosts.map((post) => (
          <div key={post.id} className="border-b border-border">
            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-8 h-8">
                  <ImageWithFallback
                    src={post.user.avatar}
                    alt={post.user.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{post.user.name}</p>
                  <p className="text-xs text-muted-foreground">{post.timeAgo}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal size={20} />
              </Button>
            </div>

            {/* Post Image */}
            <div className="aspect-square relative">
              <ImageWithFallback
                src={post.image}
                alt="Post"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Post Actions */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="p-0">
                    <Heart size={24} />
                  </Button>
                  <Button variant="ghost" size="icon" className="p-0">
                    <MessageCircle size={24} />
                  </Button>
                  <Button variant="ghost" size="icon" className="p-0">
                    <Send size={24} />
                  </Button>
                </div>
                <Button variant="ghost" size="icon" className="p-0">
                  <Bookmark size={24} />
                </Button>
              </div>

              <p className="text-sm font-medium mb-1">{post.likes} curtidas</p>
              <p className="text-sm">
                <span className="font-medium">{post.user.username}</span>{" "}
                {post.caption}
              </p>
              {post.comments > 0 && (
                <p className="text-sm text-muted-foreground mt-1">
                  Ver todos os {post.comments} comentários
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}