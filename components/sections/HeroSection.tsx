"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { itemVariants, containerVariants } from "@/lib/animations";
import { FloatingBackground } from "@/components/floating-background";
import { GaslessTransferWidget } from "@/components/gasless-transfer-widget";
import { ArrowRight, Zap, Shield, Globe } from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B0C15] via-[#111322] to-[#0A0B10]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px] mix-blend-screen animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-4000"></div>
      
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>

      <motion.div
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-16"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        <div className="flex-1 text-left">
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-300">SmoothSend V2 is Live</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-white leading-[1.1]"
            variants={itemVariants}
          >
            Zero Gas. <br/>
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Infinite Scale.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed"
            variants={itemVariants}
          >
            Send USDC and USDT across Aptos, Arbitrum, Base, and Avalanche. Our relayer pays the gas so your users don't have to.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            variants={itemVariants}
          >
            <Link href="/transfer">
              <motion.button
                className="group relative px-8 py-4 bg-white text-black rounded-xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                Start Transferring
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/docs">
              <motion.button
                className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Read Documentation
              </motion.button>
            </Link>
          </motion.div>

          {/* Feature highlights */}
          <motion.div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8" variants={containerVariants}>
             <div className="flex flex-col gap-2">
               <Zap className="w-6 h-6 text-emerald-400" />
               <span className="text-white font-semibold">Instant</span>
               <span className="text-slate-500 text-sm">Sub-second finality</span>
             </div>
             <div className="flex flex-col gap-2">
               <Shield className="w-6 h-6 text-cyan-400" />
               <span className="text-white font-semibold">Secure</span>
               <span className="text-slate-500 text-sm">Audited contracts</span>
             </div>
             <div className="flex flex-col gap-2">
               <Globe className="w-6 h-6 text-indigo-400" />
               <span className="text-white font-semibold">Cross-chain</span>
               <span className="text-slate-500 text-sm">4+ Networks</span>
             </div>
          </motion.div>
        </div>

        {/* Widget Showcase */}
        <motion.div 
          className="flex-1 w-full max-w-lg relative"
          variants={itemVariants}
        >
          {/* Glow effect behind widget */}
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
          
          <div className="relative transform hover:-translate-y-2 transition-transform duration-500 z-20">
             {/* Render actual widget but scaled down or just natively */}
             <div className="backdrop-blur-2xl bg-black/40 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
               <div className="p-1 bg-gradient-to-b from-white/10 to-transparent">
                  <GaslessTransferWidget />
               </div>
             </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
