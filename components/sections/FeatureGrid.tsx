"use client";

import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";

const features = [
  {
    title: "Gasless Transfers",
    description:
      "Send USDC and USDT without paying network gas fees. Our relayer infrastructure handles transaction costs.",
    icon: "⚡",
  },
  {
    title: "Multi-Chain Support",
    description:
      "Available on Aptos, Arbitrum, Base, and Avalanche. Transfer across networks with ease.",
    icon: "🌐",
  },
  {
    title: "Developer Friendly",
    description:
      "Integrate with our SDK. Full documentation and examples to get you started in minutes.",
    icon: "💻",
  },
  {
    title: "Secure & Reliable",
    description:
      "Built on audited smart contracts with enterprise-grade security and 99.9% uptime.",
    icon: "🔒",
  },
  {
    title: "Instant Confirmation",
    description:
      "Sub-second finality across all supported networks. Your transactions confirm in a flash.",
    icon: "⚙️",
  },
  {
    title: "Low Fees",
    description:
      "Minimal transaction fees. No surprise costs. Full transparency on pricing.",
    icon: "💰",
  },
];

export function FeatureGrid() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B0C15] to-[#1E2030]">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-4 text-white"
            variants={itemVariants}
          >
            Why Choose SmoothSend?
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Built for the modern blockchain era. Fast, cheap, and reliable.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg hover:border-[#7595FF]/50 transition-colors duration-300 group"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
