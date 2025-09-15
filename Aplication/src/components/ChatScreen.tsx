import { ArrowLeft, Phone, Video, MoreVertical, Send, Smile, Paperclip, Mic } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar } from "./ui/avatar";
import { useState } from "react";

const mockMessages = [
  {
    id: 1,
    text: "Oi! Como você está?",
    sender: "other",
    time: "14:30",
    status: "read"
  },
  {
    id: 2,
    text: "Oi Ana! Estou bem, e você?",
    sender: "me",
    time: "14:31",
    status: "read"
  },
  {
    id: 3,
    text: "Indo bem também! Você viu o post que eu fiz hoje?",
    sender: "other",
    time: "14:32",
    status: "read"
  },
  {
    id: 4,
    text: "Vi sim! Que lugar lindo! Onde foi tirada?",
    sender: "me",
    time: "14:33",
    status: "read"
  },
  {
    id: 5,
    text: "Foi na trilha do Pico da Bandeira. Recomendo muito!",
    sender: "other",
    time: "14:35",
    status: "delivered"
  }
];

const mockUser = {
  name: "Ana Silva",
  avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  online: true
};

interface ChatScreenProps {
  onBack: () => void;
}

export function ChatScreen({ onBack }: ChatScreenProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(mockMessages);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message.trim(),
        sender: "me" as const,
        time: new Date().toLocaleTimeString("pt-BR", { hour: '2-digit', minute: '2-digit' }),
        status: "sent" as const
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col bg-background h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-border z-40 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft size={24} />
            </Button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <ImageWithFallback
                    src={mockUser.avatar}
                    alt={mockUser.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </Avatar>
                {mockUser.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
                )}
              </div>
              <div>
                <p className="font-medium">{mockUser.name}</p>
                <p className="text-xs text-muted-foreground">
                  {mockUser.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Phone size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Video size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <div className="max-w-md mx-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                  msg.sender === 'me'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent text-accent-foreground'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-xs opacity-70">{msg.time}</span>
                  {msg.sender === 'me' && (
                    <div
                      className={`text-xs ${
                        msg.status === 'read' ? 'text-blue-400' :
                        msg.status === 'delivered' ? 'opacity-70' : 'opacity-50'
                      }`}
                    >
                      ✓✓
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Paperclip size={20} />
            </Button>
            
            <div className="flex-1 relative">
              <Input
                placeholder="Digite uma mensagem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pr-10"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                <Smile size={20} />
              </Button>
            </div>

            {message.trim() ? (
              <Button onClick={handleSendMessage} size="icon">
                <Send size={20} />
              </Button>
            ) : (
              <Button variant="ghost" size="icon">
                <Mic size={20} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}