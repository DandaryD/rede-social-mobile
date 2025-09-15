import { useState } from "react";
import { MobileNavigation } from "./components/MobileNavigation";
import { FeedScreen } from "./components/FeedScreen";
import { ChatListScreen } from "./components/ChatListScreen";
import { ChatScreen } from "./components/ChatScreen";
import { NotificationsScreen } from "./components/NotificationsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { StatusScreen } from "./components/StatusScreen";
import { CameraScreen } from "./components/CameraScreen";

export default function App() {
  const [currentTab, setCurrentTab] = useState("feed");
  const [currentScreen, setCurrentScreen] = useState<"main" | "chat" | "status" | "camera">("main");
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    setCurrentScreen("main");
    
    if (tab === "create") {
      setCurrentScreen("camera");
    }
  };

  const handleChatSelect = (chatId: number) => {
    setSelectedChatId(chatId);
    setCurrentScreen("chat");
  };

  const handleStoriesClick = () => {
    setCurrentScreen("status");
  };

  const handlePhotoTaken = (photo: string) => {
    // Aqui você poderia adicionar a foto aos stories ou posts
    console.log("Foto capturada:", photo);
    setCurrentScreen("main");
    setCurrentTab("feed");
  };

  const handleBackToMain = () => {
    setCurrentScreen("main");
    setSelectedChatId(null);
  };

  // Renderizar tela de chat individual
  if (currentScreen === "chat" && selectedChatId) {
    return <ChatScreen onBack={handleBackToMain} />;
  }

  // Renderizar tela de status/stories
  if (currentScreen === "status") {
    return <StatusScreen onBack={handleBackToMain} />;
  }

  // Renderizar tela de câmera
  if (currentScreen === "camera") {
    return (
      <CameraScreen
        onBack={handleBackToMain}
        onPhotoTaken={handlePhotoTaken}
      />
    );
  }

  // Renderizar tela principal com navegação
  const renderCurrentScreen = () => {
    switch (currentTab) {
      case "feed":
        return <FeedScreen onStoriesClick={handleStoriesClick} />;
      case "chat":
        return <ChatListScreen onChatSelect={handleChatSelect} />;
      case "notifications":
        return <NotificationsScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <FeedScreen onStoriesClick={handleStoriesClick} />;
    }
  };

  return (
    <div className="bg-background min-h-screen max-w-md mx-auto relative">
      {renderCurrentScreen()}
      <MobileNavigation currentTab={currentTab} onTabChange={handleTabChange} />
    </div>
  );
}