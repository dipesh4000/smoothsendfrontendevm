"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { itemVariants, containerVariants } from "@/lib/animations";
import { FloatingBackground } from "@/components/floating-background";

export function HeroSection() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingBackground />
      
      <motion.div
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-[#7595FF] via-[#9BB3FF] to-[#7595FF] bg-clip-text text-transparent"
            variants={itemVariants}
          >
            Gasless Stablecoin Payments
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Send USDC and USDT across multiple blockchains without paying for gas. 
            Built for Web3 developers and users who demand simplicity and efficiency.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={itemVariants}
          >
            <Link href="/transfer">
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-[#7595FF] to-[#5A7FD8] text-white rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-[#7595FF]/50 transition-shadow duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Transferring
              </motion.button>
            </Link>
            <Link href="/ecosystem">
              <motion.button
                className="px-8 py-4 border-2 border-[#7595FF] text-[#7595FF] rounded-lg font-semibold text-lg hover:bg-[#7595FF]/10 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Ecosystem
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {[
              { label: "Networks", value: "4+" },
              { label: "Assets", value: "2" },
              { label: "Zero Gas", value: "Yes" },
              { label: "Users", value: "Growing" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={itemVariants}
              >
                <div className="text-3xl font-bold text-[#7595FF] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
