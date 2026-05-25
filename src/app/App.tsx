import { useState, useCallback } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { RouteSelector } from "./components/RouteSelector";
import { TourGuide } from "./components/TourGuide";

type Screen = "welcome" | "route" | "tour";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [selectedRoute, setSelectedRoute] = useState<string>("");
  const [backgroundImage, setBackgroundImage] = useState<string>("");
  const [audioSrc, setAudioSrc] = useState<string>("");

  const handleStart = () => {
    setCurrentScreen("route");
  };

  const handleSelectRoute = (routeId: string) => {
    setSelectedRoute(routeId);
    setCurrentScreen("tour");
  };

  // 無限ループを防ぐために useCallback で関数を固定します
  const handleBackgroundChange = useCallback((image: string) => {
    setBackgroundImage((prev) => {
      return prev === image ? prev : image;
    });
  }, []);

  // 音声ファイルを切り替えるための関数
  const handleAudioChange = useCallback((audio: string) => {
    setAudioSrc((prev) => (prev === audio ? prev : audio));
  }, []);

  return (
    <div className="size-full flex items-center justify-center bg-gray-900">
      <div className="relative w-full max-w-[540px] h-full max-h-[960px] aspect-[9/16] overflow-hidden">
        <div className="relative size-full overflow-y-auto">
          {currentScreen === "welcome" && (
            <WelcomeScreen 
              onStart={handleStart} 
              onBackgroundChange={handleBackgroundChange} 
              onAudioChange={handleAudioChange} 
            />
          )}
          {currentScreen === "route" && (
            <RouteSelector 
              onSelectRoute={handleSelectRoute} 
              onBackgroundChange={handleBackgroundChange} 
              onAudioChange={handleAudioChange} 
            />
          )}
          {currentScreen === "tour" && (
            <TourGuide 
              routeId={selectedRoute} 
              onBackgroundChange={handleBackgroundChange} 
              onAudioChange={handleAudioChange} 
            />
          )}
        </div>
      </div>
      {/* 音声再生用のオーディオ要素 (画面には表示しない) */}
      {audioSrc && (
        <audio src={audioSrc} autoPlay loop />
      )}
    </div>
  );
}