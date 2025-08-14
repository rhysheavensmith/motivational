"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import namesData from "@/data/random_names_2025.json";

export default function Home() {
  const getRandomName = () => {
    const randomIndex = Math.floor(Math.random() * namesData.length);
    return namesData[randomIndex];
  };

  const [currentName, setCurrentName] = useState(namesData[0]);
  const [timeRemaining, setTimeRemaining] = useState(40);

  useEffect(() => {
    // Set initial random name on client side only
    setCurrentName(getRandomName());
    
    const interval = setInterval(() => {
      setCurrentName(getRandomName());
      setTimeRemaining(40);
    }, 40000);

    const countdownInterval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) return 40;
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(countdownInterval);
    };
  }, []);

  const calculateAge = (birthYear: number, deathYear: number) => {
    return deathYear - birthYear;
  };

  return (
    <div className="h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-medium text-foreground tracking-tight font-[family-name:var(--font-playfair)]">
            Your work saves lives.
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Around every 40 seconds, someone takes their own life. What you do
            here matters.
          </p>
        </motion.div>

        <div className="h-40 flex flex-col items-center justify-center gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentName.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-5xl font-light text-foreground/95 mb-2 font-[family-name:var(--font-playfair)]">
                {currentName.name}
              </h2>
              <p className="text-base md:text-lg text-foreground/70 font-light font-[family-name:var(--font-inter)]">
                {currentName.birth_year} — {currentName.death_year}
              </p>
              <p className="text-sm text-foreground/60 font-light mt-1 font-[family-name:var(--font-inter)]">
                Age{" "}
                {calculateAge(currentName.birth_year, currentName.death_year)}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="relative w-32 h-1 bg-muted-foreground/20 rounded-full overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full bg-accent/50 rounded-full"
                animate={{ width: `${(timeRemaining / 40) * 100}%` }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </div>
            <span className="text-xs text-foreground/50 font-mono min-w-[2rem]">
              {timeRemaining}s
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="space-y-4 pt-8">
            <p className="text-base text-foreground/70 font-light font-[family-name:var(--font-inter)]">
              When exhaustion sets in, remember:
            </p>
            <p className="text-2xl md:text-3xl text-accent font-normal font-[family-name:var(--font-playfair)]">
              Who we exist to serve.
            </p>
            <p className="text-sm text-foreground/60 font-light font-[family-name:var(--font-inter)]">
              One conversation. One connection. One life at a time.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </div>
  );
}
