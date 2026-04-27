"use client";

import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";

const ecosystemProjects = [
  {
    name: "Aptos Network",
    description: "Move language blockchain with native support for USDC and USDT",
    category: "Network",
  },
  {
    name: "Arbitrum",
    description: "Ethereum's scalability solution with optimistic rollups",
    category: "Network",
  },
  {
    name: "Base",
    description: "Coinbase's secure and scalable L2 built on Ethereum",
    category: "Network",
  },
  {
    name: "Avalanche",
    description: "Ultra-high performance blockchain ecosystem",
    category: "Network",
  },
  {
    name: "Circle",
    description: "USDC stablecoin infrastructure and payments platform",
    category: "Stablecoin",
  },
  {
    name: "Tether",
    description: "USDT stablecoin - the most widely adopted stablecoin",
    category: "Stablecoin",
  },
];

export function EcosystemGrid() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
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
            Our Ecosystem Partners
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            variants={itemVariants}
          >
            SmoothSend integrates with leading blockchain networks and stablecoin providers
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {ecosystemProjects.map((project, index) => (
            <motion.div
              key={index}
              className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg hover:border-[#7595FF]/50 transition-all duration-300 group"
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(117, 149, 255, 0.2)" }}
            >
              {/* Category Badge */}
              <div className="inline-block px-3 py-1 bg-[#7595FF]/10 border border-[#7595FF]/30 rounded-full mb-4">
                <span className="text-xs font-semibold text-[#7595FF]">
                  {project.category}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {project.name}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {project.description}
              </p>

              {/* Arrow */}
              <div className="mt-4 text-[#7595FF] opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                ↗
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
