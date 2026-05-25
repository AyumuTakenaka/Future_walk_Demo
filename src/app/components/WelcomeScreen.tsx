import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation, Sparkles, Footprints, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import img00 from "../../imports/タイトル_1.png";
import img30 from "../../imports/ロゴ_1.png";
import confetti from "canvas-confetti";
import { playClickSound } from "../utils/soundEffects";

interface WelcomeScreenProps {
  onStart: () => void;
  onBackgroundChange: (image: string) => void;
}

export function WelcomeScreen({ onStart, onBackgroundChange }: WelcomeScreenProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    onBackgroundChange(img00);
  }, []);

  const handleStartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();

    // キラキラエフェクト
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ['#60a5fa', '#a78bfa', '#ffffff', '#c084fc'],
      ticks: 100,
      gravity: 0.8,
      scalar: 0.8
    });

    setTimeout(() => onStart(), 300);
  };

  return (
    <div className="min-h-full flex items-center justify-center p-6 relative">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${img00})` }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full text-center mx-auto"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8 inline-block relative"
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-white/30 blur-2xl opacity-50 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div className="relative bg-white/10 backdrop-blur-md border border-white/30 p-4 rounded-full w-28 h-28 flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{
                  x: [0, 3, 0, -3, 0],
                  y: [0, -2, 0, -2, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img 
                  src={img30} 
                  alt="Logo" 
                  className="w-20 h-20 object-contain brightness-0 invert" 
                />
              </motion.div>
            </div>
            {/* キラキラパーティクル */}
            <motion.div
              className="absolute -top-2 -right-2 w-2 h-2 bg-white rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0
              }}
            />
            <motion.div
              className="absolute -bottom-2 -left-2 w-2 h-2 bg-blue-300 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5
              }}
            />
            <motion.div
              className="absolute top-0 left-0 w-2 h-2 bg-purple-300 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 1
              }}
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-4 text-white"
        >
          みらい散歩
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-white/90 mb-8"
        >
          音声ガイドで大学を巡る、全く新しい"未来"体験へ
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >

          <button
            ref={buttonRef}
            onClick={handleStartClick}
            className="w-full bg-white/10 backdrop-blur-md border border-white/30 text-white py-4 px-8 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <Sparkles className="w-5 h-5 relative z-10" />
            <span className="relative z-10">ガイドを開始</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setShowConfirm(true);
            }}
            className="w-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 py-3 px-8 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            施設をもっと見る
          </button>
        </motion.div>

      </motion.div>
      </div>

      {/* 確認ダイアログ */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900/90 border border-white/20 p-8 rounded-3xl max-w-sm w-full shadow-2xl text-center"
            >
              <p className="text-white mb-8 leading-relaxed">
                大学ホームページに移ります。<br />よろしいですか？
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    playClickSound();
                    window.location.href = "https://www.fun.ac.jp/about/facility/";
                  }}
                  className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-white py-3 rounded-xl transition-all font-medium"
                >
                  はい
                </button>
                <button
                  onClick={() => {
                    playClickSound();
                    setShowConfirm(false);
                  }}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/20 text-white py-3 rounded-xl transition-all"
                >
                  いいえ
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
