import { ArrowLeft, RotateCcw, Zap, Smile, Circle, Square } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CameraScreenProps {
  onBack: () => void;
  onPhotoTaken: (photo: string) => void;
}

export function CameraScreen({ onBack, onPhotoTaken }: CameraScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [flashMode, setFlashMode] = useState<'off' | 'on' | 'auto'>('off');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simular captura de foto (usando uma imagem de exemplo)
  const handleTakePhoto = () => {
    const mockPhoto = "https://images.unsplash.com/photo-1690389334466-9684dbf88c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzU3NTY0ODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
    setCapturedPhoto(mockPhoto);
  };

  const handleUsePhoto = () => {
    if (capturedPhoto) {
      onPhotoTaken(capturedPhoto);
    }
  };

  const handleRetakePhoto = () => {
    setCapturedPhoto(null);
  };

  const toggleFlash = () => {
    const modes: ('off' | 'on' | 'auto')[] = ['off', 'on', 'auto'];
    const currentIndex = modes.indexOf(flashMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setFlashMode(modes[nextIndex]);
  };

  if (capturedPhoto) {
    return (
      <div className="relative h-screen bg-black overflow-hidden">
        {/* Captured Photo */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={capturedPhoto}
            alt="Captured"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Header */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-50">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={handleRetakePhoto}
          >
            <ArrowLeft size={24} />
          </Button>
          <p className="text-white font-medium">Foto capturada</p>
          <div className="w-10" />
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-4 right-4 z-50">
          <div className="flex items-center justify-center gap-8">
            <Button
              variant="outline"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={handleRetakePhoto}
            >
              Refazer
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90"
              onClick={handleUsePhoto}
            >
              Usar Foto
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Camera Preview (Simulado) */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-white/50 text-center">
          <div className="w-24 h-24 border-2 border-white/30 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Circle size={48} className="text-white/30" />
          </div>
          <p className="text-sm">Visualização da câmera</p>
          <p className="text-xs mt-1">Toque no botão para capturar</p>
        </div>
      </div>

      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-white/10" />
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-50">
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20"
          onClick={onBack}
        >
          <ArrowLeft size={24} />
        </Button>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            onClick={toggleFlash}
          >
            <Zap size={20} />
            <span className="absolute -bottom-1 text-xs">
              {flashMode === 'off' ? 'OFF' : flashMode === 'on' ? 'ON' : 'AUTO'}
            </span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
          >
            <RotateCcw size={20} />
          </Button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-4 right-4 z-50">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-8">
            {/* Gallery */}
            <div className="w-12 h-12 rounded-lg border-2 border-white/30 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzU3NjQ1NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gallery"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Capture Button */}
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-white border-4 border-white/30 p-0 hover:bg-white/90"
              onClick={handleTakePhoto}
            >
              <Circle size={32} className="text-black" />
            </Button>

            {/* Mode Switch */}
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
            >
              <Square size={24} />
            </Button>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center justify-center mt-6">
          <div className="flex items-center gap-6 text-white">
            <button className="text-sm text-white/60">VÍDEO</button>
            <button className="text-sm font-medium">FOTO</button>
            <button className="text-sm text-white/60">RETRATO</button>
          </div>
        </div>
      </div>
    </div>
  );
}