import { motion } from "motion/react";
import { Route, Clock, Eye, GraduationCap, Building2, Dog, Footprints } from "lucide-react";
import { useEffect, useState } from "react";
import img00 from "../../imports/タイトル_1.png";
import confetti from "canvas-confetti";
import { playClickSound } from "../utils/soundEffects";

interface RouteOption {
  id: string;
  name: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
  spots: number;
}

interface RouteSelectorProps {
  onSelectRoute: (routeId: string) => void;
  onBackgroundChange: (image: string) => void;
}

const routes: RouteOption[] = [
  {
    id: "scenic",
    name: "絶景コース",
    description: "講堂前・デルタビスタ・正面玄関の絶景を巡る",
    duration: "15分",
    icon: <Eye className="w-6 h-6" />,
    spots: 5
  },
  {
    id: "building",
    name: "建物見学コース",
    description: "ガラス張りの教室・吹き抜け・劇場風スペースを体感",
    duration: "18分",
    icon: <Building2 className="w-6 h-6" />,
    spots: 7
  },
  {
    id: "introduction",
    name: "学校紹介コース",
    description: "図書館・体育館・研究棟・食堂など施設を総合案内",
    duration: "20分",
    icon: <GraduationCap className="w-6 h-6" />,
    spots: 8
  },
  {
    id: "dog-walk",
    name: "犬の散歩コース",
    description: "グラウンド・並木道など屋外を散策",
    duration: "12分",
    icon: <Dog className="w-6 h-6" />,
    spots: 4
  },
  {
    id: "light",
    name: "負担軽めコース",
    description: "ミュージアム・講堂前・並木道をゆったり巡る",
    duration: "10分",
    icon: <Footprints className="w-6 h-6" />,
    spots: 5
  }
];

export function RouteSelector({ onSelectRoute, onBackgroundChange }: RouteSelectorProps) {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    onBackgroundChange(img00);

    // 背景キラキラエフェクト
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100
      };
      setSparkles(prev => [...prev.slice(-5), newSparkle]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleRouteClick = (routeId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { x, y },
      colors: ['#60a5fa', '#a78bfa', '#ffffff', '#c084fc'],
      ticks: 80,
      scalar: 0.7
    });

    setTimeout(() => onSelectRoute(routeId), 300);
  };

  return (
    <div className="min-h-full p-6 relative">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${img00})` }}
      />
      <div className="absolute inset-0 bg-black/40" />
      {/* 背景キラキラエフェクト */}
      {sparkles.map(sparkle => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      ))}
      <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto pt-8"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-4 rounded-full">
              <Route className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          <h2 className="text-white mb-2">おすすめルートを選択</h2>
          <p className="text-blue-200 text-sm">
            興味や目的に合わせたコースをご案内します
          </p>
        </div>

        <div className="space-y-4">
          {routes.map((route, index) => (
            <motion.button
              key={route.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={(e) => handleRouteClick(route.id, e)}
              className="w-full bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 active:scale-98 transition-all duration-300 text-left group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 0.5
                }}
              />
              <div className="flex items-start gap-4 relative z-10">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl border border-white/30 text-white flex-shrink-0">
                  {route.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">{route.name}</h3>
                  <p className="text-white/80 text-sm mb-3">{route.description}</p>
                  <div className="flex gap-4 text-white/70 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{route.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>{route.spots}箇所</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
      </div>
    </div>
  );
}
