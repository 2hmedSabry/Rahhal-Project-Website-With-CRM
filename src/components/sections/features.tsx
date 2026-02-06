"use client";

import { Car, Shield, Clock, MapPin, Smartphone, Zap, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";

const features = [
  { 
    icon: Car, 
    title: "Premium Fleet", 
    desc: "Choose from a wide range of top-rated, well-maintained vehicles for every occasion.",
    gradient: "from-[#FF8605] to-orange-400",
    bgGradient: "from-[#FF8605]/20 to-orange-400/10",
    shadowColor: "shadow-[#FF8605]/20"
  },
  { 
    icon: Shield, 
    title: "Maximum Safety", 
    desc: "Real-time tracking, verified captains, and 24/7 support for your complete peace of mind.",
    gradient: "from-[#0F253A] to-slate-600",
    bgGradient: "from-[#0F253A]/20 to-slate-600/10",
    shadowColor: "shadow-[#0F253A]/20"
  },
  { 
    icon: Clock, 
    title: "Instant Booking", 
    desc: "Get a ride in minutes with our advanced AI-powered dispatching algorithm.",
    gradient: "from-cyan-500 to-blue-500",
    bgGradient: "from-cyan-500/20 to-blue-500/10",
    shadowColor: "shadow-cyan-500/20"
  },
  { 
    icon: MapPin, 
    title: "Accurate Locations", 
    desc: "Precise GPS tracking for both captains and passengers with live map updates.",
    gradient: "from-red-500 to-rose-400",
    bgGradient: "from-red-500/20 to-rose-400/10",
    shadowColor: "shadow-red-500/20"
  },
  { 
    icon: Smartphone, 
    title: "Easy Payments", 
    desc: "Pay seamlessly with cards, wallets, crypto, or cash. Your choice, always.",
    gradient: "from-violet-500 to-purple-400",
    bgGradient: "from-violet-500/20 to-purple-400/10",
    shadowColor: "shadow-violet-500/20"
  },
  { 
    icon: Zap, 
    title: "Fixed Pricing", 
    desc: "No surge pricing, no hidden fees. Know your exact fare before you book.",
    gradient: "from-orange-500 to-amber-400",
    bgGradient: "from-orange-500/20 to-amber-400/10",
    shadowColor: "shadow-orange-500/20"
  }
];

// 3D Card component with tilt effect
function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100
      }}
      className="perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`
          relative group cursor-pointer
          bg-gradient-to-br ${feature.bgGradient}
          dark:bg-gradient-to-br dark:from-slate-900/80 dark:to-slate-800/50
          backdrop-blur-xl border border-white/20 dark:border-white/10
          rounded-3xl p-8
          transition-all duration-500
          hover:shadow-2xl ${feature.shadowColor}
        `}
      >
        {/* Animated border gradient on hover */}
        <motion.div
          className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.gradient} opacity-0 -z-10`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Floating particles effect on hover */}
        {isHovered && (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient}`}
                initial={{ 
                  x: 40 + i * 20, 
                  y: 40,
                  opacity: 0,
                  scale: 0
                }}
                animate={{ 
                  y: [-20, -60],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.5]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
              />
            ))}
          </>
        )}

        {/* Icon with glow effect */}
        <motion.div 
          className={`
            relative h-16 w-16 rounded-2xl mb-6 
            flex items-center justify-center 
            bg-gradient-to-br ${feature.gradient}
            shadow-lg ${feature.shadowColor}
          `}
          style={{ transform: "translateZ(40px)" }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <feature.icon className="h-8 w-8 text-white" />
          
          {/* Glow ring on hover */}
          <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} blur-xl`}
            animate={{ opacity: isHovered ? 0.6 : 0, scale: isHovered ? 1.3 : 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Title with gradient on hover */}
        <motion.h3 
          className="text-xl font-bold mb-3 transition-all duration-300"
          style={{ transform: "translateZ(30px)" }}
        >
          <span className={`
            bg-clip-text transition-all duration-300
            ${isHovered ? `text-transparent bg-gradient-to-r ${feature.gradient}` : ''}
          `}>
            {feature.title}
          </span>
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-muted-foreground leading-relaxed mb-4"
          style={{ transform: "translateZ(20px)" }}
        >
          {feature.desc}
        </motion.p>

        {/* Learn more link that appears on hover */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
          transition={{ duration: 0.3 }}
          className={`flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}
        >
          Learn more
          <ArrowRight className={`h-4 w-4 text-current`} style={{ color: 'currentcolor' }} />
        </motion.div>

        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none"
          style={{ transform: "translateZ(50px)" }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
            animate={{ x: isHovered ? "200%" : "-100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative py-28 bg-white dark:bg-[#0D0D0D] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF8605]/10 rounded-full blur-[150px]"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#0F253A]/10 rounded-full blur-[150px]"
          animate={{ 
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with staggered animation */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FF8605]/10 mb-6"
          >
            <Zap className="w-8 h-8 text-[#FF8605]" />
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Why choose{" "}
            <span className="bg-gradient-to-r from-[#FF8605] to-[#0F253A] bg-clip-text text-transparent">
              Rahall
            </span>
            ?
          </motion.h2>
          
          <motion.p 
            className="text-muted-foreground text-lg md:text-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We&apos;re redefining smart transportation with cutting-edge technology, 
            uncompromising safety, and a commitment to excellence.
          </motion.p>
        </motion.div>
        
        {/* Features Grid with 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} feature={feature} index={idx} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FF8605] text-white font-semibold text-lg shadow-xl shadow-[#FF8605]/20 transition-all hover:shadow-2xl hover:shadow-[#FF8605]/30"
          >
            Explore All Features
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
