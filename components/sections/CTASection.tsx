"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";

export function CTASection() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Headline */}
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-6 text-white"
            variants={itemVariants}
          >
            Ready to Transform Payments?
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Join thousands of developers building the future of commerce on blockchain.
            Start transferring gasless stablecoins in minutes.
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
                Launch App
              </motion.button>
            </Link>
            <a href="https://docs.smoothsend.xyz" target="_blank" rel="noopener noreferrer">
              <motion.button
                className="px-8 py-4 border-2 border-[#7595FF] text-[#7595FF] rounded-lg font-semibold text-lg hover:bg-[#7595FF]/10 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Read Docs
              </motion.button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
