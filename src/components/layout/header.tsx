"use client";

import Link from "next/link";
import { UserNav } from "./user-nav";
import { ThemeToggle } from "./theme-toggle";
import { Car, Menu, X, ChevronRight, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "Pricing", href: "/#pricing" },
  { name: "About", href: "/#about" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [activeHash, setActiveHash] = useState("");
  const { scrollY } = useScroll();

  // Track scroll position
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Track hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };
    
    // Set initial hash
    setActiveHash(window.location.hash);
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled 
            ? "bg-white/90 dark:bg-[#0D0D0D]/90 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/10 shadow-lg shadow-black/5" 
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className={cn(
            "flex items-center justify-between transition-all duration-300",
            isScrolled ? "h-16" : "h-20"
          )}>
            {/* Logo */}
            <Link href="/" className="group flex items-center space-x-3 relative z-10">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF8605] to-[#e67504] text-white shadow-lg shadow-[#FF8605]/30">
                  <Car className="h-6 w-6" />
                </div>
                {/* Animated glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-[#FF8605] blur-lg opacity-0 group-hover:opacity-40"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-[#FF8605] via-[#ff9a33] to-[#0F253A] bg-clip-text text-transparent">
                  Rahall
                </span>
                <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase -mt-1 hidden sm:block">
                  Smart Mobility
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center">
              <div className="flex items-center bg-slate-100/80 dark:bg-white/5 rounded-full px-2 py-1.5 backdrop-blur-sm">
                {navItems.map((item) => {
                  // Check if this item is active based on hash or pathname
                  const itemHash = item.href.includes('#') ? item.href.split('#')[1] : '';
                  const isActive = item.href === '/' 
                    ? (pathname === '/' && activeHash === '') 
                    : activeHash === `#${itemHash}`;
                  const isHovered = hoveredItem === item.href;
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setHoveredItem(item.href)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className="relative px-4 py-2 text-sm font-medium transition-colors"
                    >
                      {/* Background pill on hover/active */}
                      <AnimatePresence>
                        {(isActive || isHovered) && (
                          <motion.div
                            layoutId="navPill"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className={cn(
                              "absolute inset-0 rounded-full",
                              isActive 
                                ? "bg-[#FF8605] shadow-lg shadow-[#FF8605]/20" 
                                : "bg-white dark:bg-white/10"
                            )}
                          />
                        )}
                      </AnimatePresence>
                      <span className={cn(
                        "relative z-10 transition-colors duration-200",
                        isActive 
                          ? "text-white" 
                          : isHovered 
                            ? "text-[#FF8605] dark:text-[#FF8605]" 
                            : "text-muted-foreground"
                      )}>
                        {item.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              
              {/* Desktop CTA */}
              <div className="hidden sm:block">
                <UserNav />
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex items-center justify-center h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Animated bottom border on scroll */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF8605] to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ 
            scaleX: isScrolled ? 1 : 0, 
            opacity: isScrolled ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-white dark:bg-[#0D0D0D] shadow-2xl md:hidden overflow-y-auto"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF8605] text-white">
                      <Car className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-[#FF8605] to-[#0F253A] bg-clip-text text-transparent">
                      Rahall
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="flex-1 p-6">
                  <div className="space-y-2">
                    {navItems.map((item, index) => {
                      // Check if this item is active based on hash or pathname
                      const itemHash = item.href.includes('#') ? item.href.split('#')[1] : '';
                      const isActive = item.href === '/' 
                        ? (pathname === '/' && activeHash === '') 
                        : activeHash === `#${itemHash}`;
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center justify-between px-4 py-4 rounded-2xl text-lg font-medium transition-all",
                              isActive 
                                ? "bg-[#FF8605] text-white shadow-lg shadow-[#FF8605]/20"
                                : "hover:bg-slate-100 dark:hover:bg-white/5"
                            )}
                          >
                            <span>{item.name}</span>
                            <ChevronRight className={cn(
                              "h-5 w-5 transition-transform",
                              isActive ? "text-white" : "text-muted-foreground"
                            )} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </nav>

                {/* Mobile Menu Footer */}
                <div className="p-6 border-t border-slate-200 dark:border-white/10 space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button 
                      className="w-full h-14 text-lg rounded-2xl bg-[#FF8605] hover:bg-[#e67504] shadow-lg shadow-[#FF8605]/20"
                      asChild
                    >
                      <Link href="/signup" className="flex items-center justify-center gap-2">
                        <Sparkles className="h-5 w-5" />
                        Get Started Free
                      </Link>
                    </Button>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button 
                      variant="outline" 
                      className="w-full h-12 text-base rounded-2xl"
                      asChild
                    >
                      <Link href="/login">Sign In</Link>
                    </Button>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-sm text-muted-foreground pt-4"
                  >
                    Smart transportation for everyone 🚗
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
