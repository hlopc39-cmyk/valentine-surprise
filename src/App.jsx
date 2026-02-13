import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Gift, Share2, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ValentineSurprise() {
  // 💖 EDIT THESE DETAILS
  const girlfriendName = "My Love";
  const loveStartDate = new Date("2024-02-14");

  const [showIntro, setShowIntro] = useState(true);
  const [showLetter, setShowLetter] = useState(false);
  const [daysTogether, setDaysTogether] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showFireworks, setShowFireworks] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [loveMeter, setLoveMeter] = useState(0);
  const [countdown, setCountdown] = useState(0);

  const loveMessage = `From the moment you entered my life, everything changed. You are my happiness, my peace, my smile, and my forever. This little world is made just to remind you how deeply I love you.`;

  // Days together
  useEffect(() => {
    const today = new Date();
    const diff = Math.floor(
      (today.getTime() - loveStartDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    setDaysTogether(diff);
  }, []);

  // Typing animation
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(loveMessage.slice(0, i));
      i++;
      if (i > loveMessage.length) clearInterval(interval);
    }, 35);
    return () => clearInterval(interval);
  }, []);

  // Love meter animation
  useEffect(() => {
    let value = 0;
    const timer = setInterval(() => {
      value += 1;
      setLoveMeter(value);
      if (value >= 100) clearInterval(timer);
    }, 25);
  }, []);

  // Countdown to next Valentine
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const nextValentine = new Date(now.getFullYear(), 1, 14);
      if (now > nextValentine) nextValentine.setFullYear(now.getFullYear() + 1);
      const diff = Math.floor((nextValentine - now) / (1000 * 60 * 60 * 24));
      setCountdown(diff);
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 60000);
    return () => clearInterval(timer);
  }, []);

  // Cursor heart trail
  useEffect(() => {
    const handleMove = (e) => {
      const id = Date.now();
      setHearts((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 800);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Share feature
  const sharePage = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "A Surprise For You ❤️",
        text: "I made something special for you 💌",
        url: window.location.href,
      });
    } else {
      alert("Copy this link and send it to her ❤️");
    }
  };

  // Animated stars background
  const Stars = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2 + Math.random() * 3, repeat: Infinity }}
          className="absolute text-yellow-200"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        >
          <Star size={10} />
        </motion.div>
      ))}
    </div>
  );

  // Fireworks animation
  const Fireworks = () => (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center text-5xl">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 1.5, delay: Math.random() }}
          className="absolute"
        >
          🎆
        </motion.div>
      ))}
    </div>
  );

  // Intro Screen
  if (showIntro) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-center p-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Sparkles className="mx-auto mb-6 text-pink-400" size={60} />
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            A Special Surprise Awaits ❤️
          </h1>
          <Button
            className="bg-rose-500 hover:bg-rose-600 text-lg px-8 py-6"
            onClick={() => setShowIntro(false)}
          >
            Enter My Heart 💖
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <Stars />
      {showFireworks && <Fireworks />}

      {/* Cursor Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 2, y: -30 }}
          transition={{ duration: 0.8 }}
          className="fixed text-rose-400 pointer-events-none"
          style={{ left: heart.x, top: heart.y }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Music */}
      <audio autoPlay loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
        <Heart className="mx-auto w-14 h-14 text-red-500 mb-4" />
        <h1 className="text-4xl md:text-6xl font-bold text-rose-600 mb-4">
          Happy Valentine's Day {girlfriendName} ❤️
        </h1>
        <p className="text-lg md:text-xl text-gray-700 min-h-[80px]">
          {typedText}|
        </p>
      </motion.div>

      {/* Days Counter */}
      <div className="bg-white/80 shadow-lg rounded-2xl p-6 mt-8">
        <h2 className="text-xl font-semibold text-rose-500">
          💖 Together for {daysTogether} days
        </h2>
        <p className="text-gray-600 mt-2">
          ⏳ {countdown} days until next Valentine's Day
        </p>
      </div>

      {/* Love Meter */}
      <div className="w-72 mt-8">
        <p className="text-rose-600 font-semibold mb-2">Love Level ❤️</p>
        <div className="w-full bg-white rounded-full h-4 overflow-hidden shadow">
          <motion.div
            className="h-4 bg-rose-500"
            initial={{ width: 0 }}
            animate={{ width: `${loveMeter}%` }}
            transition={{ duration: 2 }}
          />
        </div>
        <p className="text-sm mt-1 text-gray-600">{loveMeter}% Infinite Love</p>
      </div>

      {/* Timeline */}
      <div className="mt-12 max-w-xl text-left bg-white/80 rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-rose-500 mb-4 text-center">
          Our Love Story ❤️
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li>✨ The day we met — everything changed</li>
          <li>💬 Our first long conversation</li>
          <li>😊 First laugh together</li>
          <li>❤️ Today — still choosing each other</li>
        </ul>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex gap-4 flex-wrap justify-center">
        <Button
          className="rounded-2xl text-lg px-8 py-6 bg-rose-500 hover:bg-rose-600"
          onClick={() => setShowLetter(true)}
        >
          Open Your Surprise 🎁
        </Button>

        <Button variant="outline" className="rounded-2xl text-lg px-6 py-6" onClick={sharePage}>
          <Share2 className="mr-2" /> Share ❤️
        </Button>
      </div>

      {/* Proposal Popup */}
      <AnimatePresence>
        {showLetter && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md shadow-2xl text-center"
            >
              <Gift className="mx-auto text-rose-500 mb-4" size={40} />
              <h3 className="text-2xl font-semibold text-rose-600 mb-3">
                Will you be mine forever? ❤️
              </h3>
              <div className="flex gap-4 justify-center mt-4">
                <Button
                  className="bg-rose-500 hover:bg-rose-600"
                  onClick={() => {
                    setShowFireworks(true);
                    setTimeout(() => setShowFireworks(false), 2000);
                  }}
                >
                  YES 💖
                </Button>
                <Button variant="outline">FOREVER ❤️</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <p className="mt-12 text-gray-600">Made with ❤️ just for {girlfriendName}</p>
    </div>
  );
}
