import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight, Shield, Clock, User, Car } from "lucide-react";
import { motion } from "framer-motion";
import { IPhoneMockup } from "@/components/ui/iphone-mockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950/20 pt-20 pb-24 lg:pt-32 lg:pb-32">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 blur-3xl pointer-events-none"
      >
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#FF8605]/40"
        />
        <motion.div 
          animate={{ 
            x: [0, -40, 0],
            y: [0, -50, 0],
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-[#0F253A]/40"
        />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Text */}
          <div className="space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left duration-1000">
            <Badge variant="outline" className="rounded-full border-[#FF8605]/30 bg-[#FF8605]/10 px-3 py-1 text-sm font-medium text-[#FF8605] dark:bg-[#FF8605]/20 dark:border-[#FF8605]/40 dark:text-[#FF8605]">
              <span className="mr-2 flex h-2 w-2 rounded-full bg-[#FF8605]"></span>
              Now available in 20+ cities
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
              Your <span className="bg-gradient-to-r from-[#FF8605] to-[#0F253A] bg-clip-text text-transparent">Premium Ride</span>,
              <br />Just a Tap Away
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience Rahall – the smartest way to move. Whether it&apos;s a quick trip to work or a late-night ride home, we&apos;ve got you covered with premium comfort and unbeatable safety.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-[#FF8605] hover:bg-[#e67504] shadow-xl shadow-[#FF8605]/20 transition-all hover:scale-105">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 transition-all hover:bg-slate-100 dark:hover:bg-slate-800">
                Download App
              </Button>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <Avatar key={i} className="h-10 w-10 border-2 border-white dark:border-slate-950">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} alt={`User ${i}`} />
                    <AvatarFallback>U{i}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="text-sm font-medium">
                <span className="text-blue-600 dark:text-blue-400">4.9/5</span> on App Store
              </div>
            </div>
          </div>

          {/* Right Side: iPhone Mockup */}
          <div className="relative animate-in fade-in slide-in-from-right duration-1000">
            <IPhoneMockup />
            
            {/* Floating Cards for Glassmorphism effect */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <User className="h-5 w-5 text-blue-600" />
                </div>                <div>
                  <h4 className="font-bold text-sm">Passenger Mode</h4>
                  <p className="text-xs text-muted-foreground">Book rides easily</p>
                </div>
              </div>
            </div>
            
            <div className="z-1 absolute -top-6 -right-6 z-20 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <Car className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Driver Mode</h4>
                  <p className="text-xs text-muted-foreground">Earn on your schedule</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
