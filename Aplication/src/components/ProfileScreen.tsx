import { Settings, Grid, Bookmark, UserPlus, MoreHorizontal } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const mockProfile = {
  name: "Seu Perfil",
  username: "seuperfil",
  avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9maWxlJTIwYXZhdGFyJTIwcGVyc29ufGVufDF8fHx8MTc1NzU5NzgxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  bio: "Amante da natureza 🌿 | Fotógrafo | Viajante",
  posts: 24,
  followers: 1234,
  following: 567
};

const mockPosts = [
  "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzU3NjQ1NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3NjQxNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzU3NjQ1NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzU3NjQxNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
];

export function ProfileScreen() {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-border z-40 px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-semibold">{mockProfile.username}</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <UserPlus size={24} />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings size={24} />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 pb-20">
        {/* Profile Info */}
        <div className="p-4">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="w-20 h-20">
              <ImageWithFallback
                src={mockProfile.avatar}
                alt={mockProfile.name}
                className="w-full h-full object-cover rounded-full"
              />
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center justify-around text-center mb-3">
                <div>
                  <p className="font-semibold">{mockProfile.posts}</p>
                  <p className="text-sm text-muted-foreground">posts</p>
                </div>
                <div>
                  <p className="font-semibold">{mockProfile.followers.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">seguidores</p>
                </div>
                <div>
                  <p className="font-semibold">{mockProfile.following}</p>
                  <p className="text-sm text-muted-foreground">seguindo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="font-semibold">{mockProfile.name}</h2>
            <p className="text-sm text-muted-foreground">{mockProfile.bio}</p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              Editar perfil
            </Button>
            <Button variant="outline" className="flex-1">
              Compartilhar perfil
            </Button>
            <Button variant="outline" size="icon">
              <MoreHorizontal size={20} />
            </Button>
          </div>
        </div>

        {/* Posts Grid */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mx-4 mb-4">
            <TabsTrigger value="posts" className="flex items-center gap-2">
              <Grid size={16} />
              Posts
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center gap-2">
              <Bookmark size={16} />
              Salvos
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="posts" className="mt-0">
            <div className="grid grid-cols-3 gap-1 px-4">
              {mockPosts.map((post, index) => (
                <div key={index} className="aspect-square">
                  <ImageWithFallback
                    src={post}
                    alt={`Post ${index + 1}`}
                    className="w-full h-full object-cover rounded-sm"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="saved" className="mt-0">
            <div className="flex flex-col items-center justify-center py-12 px-4">
              <Bookmark size={48} className="text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Nenhum post salvo ainda
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}