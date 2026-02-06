"use client";

import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax transforms - only applied on desktop
  const heroY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, isMobile ? 1 : 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1 : 0.95]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#0D0D0D]">
      {/* Hero Section with parallax effect */}
      <motion.div 
        ref={heroRef}
        style={{ 
          y: heroY, 
          opacity: heroOpacity,
          scale: heroScale
        }}
        className="relative z-10"
      >
        <Hero />
      </motion.div>

      {/* Features Section */}
      <div className="relative z-20">
        <Features />
      </div>
    </div>
  );
}
