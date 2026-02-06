"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Star, Car, User, Phone, MessageCircle } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function IPhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: "280px" }}>
      {/* iPhone Frame */}
      <div className="relative bg-slate-900 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-3xl z-20" />
        
        {/* Screen */}
        <div className="relative bg-slate-950 rounded-[2.5rem] overflow-hidden" style={{ height: "560px" }}>
          {/* Status Bar */}
          <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-slate-900/80 to-transparent z-10 flex items-center justify-between px-8 pt-2">
            <span className="text-white text-xs font-medium">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 border border-white rounded-sm">
                <div className="w-3 h-1.5 bg-[#FF8605] rounded-sm" />
              </div>
            </div>
          </div>

          {/* Scrolling Content Container */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ y: [0, -560, -1120, -560, 0] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.3, 0.5, 0.7, 1]
              }}
              className="flex flex-col"
            >
              {/* Screen 1: Passenger View - Request Ride */}
              <div className="h-[560px] flex-shrink-0 bg-gradient-to-b from-slate-900 to-slate-950 p-6 pt-14">
                <div className="text-center mb-6">
                  <h3 className="text-white text-lg font-bold">Book Your Ride</h3>
                  <p className="text-slate-400 text-xs">As a Passenger</p>
                </div>
                
                {/* Map Placeholder */}
                <div className="relative h-40 rounded-2xl bg-slate-800 mb-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF8605]/30 to-[#0F253A]/30" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-white/10 backdrop-blur px-2 py-1 rounded text-xs text-white">
                    Live Map
                  </div>
                </div>

                {/* Pickup & Dropoff */}
                <div className="bg-slate-800/50 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-[#FF8605] rounded-full" />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Current Location</p>
                      <p className="text-slate-400 text-xs">Downtown Mall</p>
                    </div>
                  </div>
                  <div className="border-l-2 border-dashed border-slate-600 h-4 ml-1.5" />
                  <div className="flex items-center gap-3">
                    <MapPin className="w-3 h-3 text-red-500" />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Destination</p>
                      <p className="text-slate-400 text-xs">Airport Terminal 1</p>
                    </div>
                  </div>
                </div>

                {/* Ride Options */}
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 bg-blue-600 rounded-xl p-3 text-center">
                    <Car className="w-5 h-5 text-white mx-auto mb-1" />
                    <p className="text-white text-xs font-medium">Economy</p>
                    <p className="text-blue-200 text-xs">$12.50</p>
                  </div>
                  <div className="flex-1 bg-slate-800 rounded-xl p-3 text-center border border-slate-700">
                    <Car className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-slate-300 text-xs font-medium">Premium</p>
                    <p className="text-slate-400 text-xs">$24.00</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 bg-gradient-to-r from-[#FF8605] to-[#e67504] text-white py-3 rounded-xl font-bold text-sm"
                >
                  Request Ride
                </motion.button>
              </div>

              {/* Screen 2: Driver Arriving */}
              <div className="h-[560px] flex-shrink-0 bg-gradient-to-b from-slate-900 to-slate-950 p-6 pt-14">
                <div className="text-center mb-4">
                  <h3 className="text-white text-lg font-bold">Driver On The Way</h3>
                  <p className="text-[#FF8605] text-xs">Arriving in 3 min</p>
                </div>

                {/* Driver Card */}
                <div className="bg-slate-800/50 rounded-2xl p-4 mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14 border-2 border-[#FF8605]">
                      <AvatarImage src="https://i.pravatar.cc/150?u=driver1" alt="Driver" />
                      <AvatarFallback>AH</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-white font-bold">Ahmed Hassan</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-yellow-500 text-xs">4.95</span>
                        <span className="text-slate-400 text-xs">• 2,341 trips</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-700">
                    <div className="flex-1 bg-slate-700/50 rounded-lg p-2 text-center">
                      <p className="text-white text-xs font-medium">Toyota Camry</p>
                      <p className="text-slate-400 text-xs">ABC 1234</p>
                    </div>
                    <button className="p-3 bg-[#FF8605] rounded-xl">
                      <Phone className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-3 bg-blue-600 rounded-xl">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>

                {/* Mini Map with Route */}
                <div className="relative h-36 rounded-2xl bg-slate-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF8605]/20 to-[#0F253A]/20" />
                  {/* Animated route line */}
                  <motion.div
                    animate={{ x: [-20, 60] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"
                  />
                  <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-[#FF8605] rounded-full" />
                </div>

                <div className="mt-4 text-center">
                  <p className="text-slate-400 text-xs">Your driver is on the way</p>
                  <p className="text-white text-sm font-medium mt-1">Meet at pickup point</p>
                </div>
              </div>

              {/* Screen 3: Driver View - Accept Ride */}
              <div className="h-[560px] flex-shrink-0 bg-gradient-to-b from-slate-900 to-slate-950 p-6 pt-14">
                <div className="text-center mb-4">
                  <h3 className="text-white text-lg font-bold">New Ride Request</h3>
                  <p className="text-blue-400 text-xs">As a Driver</p>
                </div>

                {/* Passenger Card */}
                <div className="bg-gradient-to-r from-[#FF8605]/20 to-[#0F253A]/20 border border-[#FF8605]/30 rounded-2xl p-4 mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-white/20">
                      <AvatarImage src="https://i.pravatar.cc/150?u=passenger1" alt="Passenger" />
                      <AvatarFallback>SA</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-white font-bold">Sarah A.</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-yellow-500 text-xs">4.8</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#FF8605] font-bold text-lg">$15.50</p>
                      <p className="text-slate-400 text-xs">5.2 km</p>
                    </div>
                  </div>
                </div>

                {/* Route Info */}
                <div className="bg-slate-800/50 rounded-2xl p-4 space-y-3 mb-4">
                  <div className="flex items-center gap-3">
                    <Navigation className="w-4 h-4 text-[#FF8605]" />
                    <div className="flex-1">
                      <p className="text-slate-400 text-xs">PICKUP</p>
                      <p className="text-white text-sm">Downtown Mall, Gate 3</p>
                    </div>
                    <span className="text-blue-400 text-xs">0.8 km</span>
                  </div>
                  <div className="border-l-2 border-dashed border-slate-600 h-4 ml-2" />
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <div className="flex-1">
                      <p className="text-slate-400 text-xs">DROPOFF</p>
                      <p className="text-white text-sm">Airport Terminal 1</p>
                    </div>
                  </div>
                </div>

                {/* Timer */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-center mb-4"
                >
                  <p className="text-slate-400 text-xs">Time to accept</p>
                  <p className="text-white text-2xl font-bold">0:15</p>
                </motion.div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold text-sm border border-slate-700">
                    Decline
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-[#FF8605] to-orange-500 text-white py-3 rounded-xl font-bold text-sm"
                  >
                    Accept
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
        </div>
      </div>

      {/* Phone Shadow/Reflection */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[200px] h-8 bg-black/20 blur-xl rounded-full" />
    </div>
  );
}
