import { Heart, MessageCircle, UserPlus, AtSign } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";

const mockNotifications = [
  {
    id: 1,
    type: "like",
    user: {
      name: "Carlos Santos",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    action: "curtiu sua foto",
    time: "5 min",
    postImage: "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    read: false
  },
  {
    id: 2,
    type: "comment",
    user: {
      name: "Mariana Costa",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    action: "comentou: 'Que lugar incrível!'",
    time: "15 min",
    postImage: "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3NjQxNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    read: false
  },
  {
    id: 3,
    type: "follow",
    user: {
      name: "Pedro Oliveira",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    action: "começou a seguir você",
    time: "1h",
    read: true
  },
  {
    id: 4,
    type: "mention",
    user: {
      name: "Ana Silva",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    action: "marcou você em um comentário",
    time: "2h",
    read: true
  },
  {
    id: 5,
    type: "like",
    user: {
      name: "Luciana Ferreira",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    action: "curtiu sua foto",
    time: "3h",
    postImage: "https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzU3NjQ1NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    read: true
  }
];

export function NotificationsScreen() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "like":
        return <Heart className="text-red-500" size={16} />;
      case "comment":
        return <MessageCircle className="text-blue-500" size={16} />;
      case "follow":
        return <UserPlus className="text-green-500" size={16} />;
      case "mention":
        return <AtSign className="text-orange-500" size={16} />;
      default:
        return <Heart className="text-red-500" size={16} />;
    }
  };

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-border z-40 px-4 py-3">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-semibold">Notificações</h1>
        </div>
      </header>

      {/* Notifications */}
      <div className="flex-1 pb-20">
        {mockNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`flex items-center gap-3 p-4 hover:bg-accent cursor-pointer border-b border-border/50 ${
              !notification.read ? "bg-accent/30" : ""
            }`}
          >
            <div className="relative">
              <Avatar className="w-12 h-12">
                <ImageWithFallback
                  src={notification.user.avatar}
                  alt={notification.user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </Avatar>
              <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-1">
                {getNotificationIcon(notification.type)}
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm">
                <span className="font-medium">{notification.user.name}</span>{" "}
                {notification.action}
              </p>
              <p className="text-xs text-muted-foreground">{notification.time}</p>
            </div>

            {notification.postImage && (
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={notification.postImage}
                  alt="Post"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {notification.type === "follow" && (
              <Button variant="outline" size="sm">
                Seguir
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}