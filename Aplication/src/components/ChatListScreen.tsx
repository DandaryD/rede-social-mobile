import { Search, Edit } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";

const mockChats = [
  {
    id: 1,
    user: {
      name: "Ana Silva",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    lastMessage: "Oi! Como você está?",
    time: "14:30",
    unread: 2,
    online: true
  },
  {
    id: 2,
    user: {
      name: "Carlos Santos",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    lastMessage: "Vamos marcar aquele café!",
    time: "13:15",
    unread: 0,
    online: false
  },
  {
    id: 3,
    user: {
      name: "Mariana Costa",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    lastMessage: "Adorei as fotos da viagem!",
    time: "12:45",
    unread: 1,
    online: true
  },
  {
    id: 4,
    user: {
      name: "Pedro Oliveira",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    lastMessage: "Você viu o que aconteceu?",
    time: "11:20",
    unread: 0,
    online: false
  },
  {
    id: 5,
    user: {
      name: "Luciana Ferreira",
      avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    lastMessage: "Obrigada pela ajuda hoje!",
    time: "09:30",
    unread: 0,
    online: true
  }
];

interface ChatListScreenProps {
  onChatSelect: (chatId: number) => void;
}

export function ChatListScreen({ onChatSelect }: ChatListScreenProps) {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-border z-40 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto mb-3">
          <h1 className="text-xl font-semibold">Conversas</h1>
          <Button variant="ghost" size="icon">
            <Edit size={24} />
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            placeholder="Buscar conversas..."
            className="pl-10"
          />
        </div>
      </header>

      {/* Chat List */}
      <div className="flex-1 pb-20">
        {mockChats.map((chat) => (
          <div
            key={chat.id}
            className="flex items-center gap-3 p-4 hover:bg-accent cursor-pointer border-b border-border/50"
            onClick={() => onChatSelect(chat.id)}
          >
            <div className="relative">
              <Avatar className="w-12 h-12">
                <ImageWithFallback
                  src={chat.user.avatar}
                  alt={chat.user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </Avatar>
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-medium truncate">{chat.user.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{chat.time}</span>
                  {chat.unread > 0 && (
                    <Badge variant="default" className="rounded-full min-w-[20px] h-5 text-xs flex items-center justify-center">
                      {chat.unread}
                    </Badge>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}