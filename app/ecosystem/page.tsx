"use client";

import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { ClientOnly } from "@/components/ui/client-only";
import { StatusNotification } from "@/components/status-notification";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";

export const metadata = {
  title: "Ecosystem | SmoothSend",
  description: "Discover our partner networks and projects that power gasless stablecoin transfers.",
};

export default function EcosystemPage() {
  return (
    <PageTransition>
      <PageLayout className="bg-gradient-to-b from-[#0B0C15] to-[#1E2030]">
        <ClientOnly>
          <StatusNotification />
        </ClientOnly>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <motion.h1
              className="text-5xl sm:text-6xl font-bold mb-6 text-white"
              variants={itemVariants}
            >
              Our Ecosystem
            </motion.h1>
            <motion.p
              className="text-lg text-gray-400 leading-relaxed"
              variants={itemVariants}
            >
              SmoothSend is built on a foundation of trusted blockchain networks and leading stablecoin providers.
              Together, we're reshaping the future of value movement.
            </motion.p>
          </motion.div>

          <EcosystemGrid />

          {/* Additional Info */}
          <motion.div
            className="mt-20 max-w-4xl mx-auto"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div
              className="p-8 bg-gradient-to-r from-[#7595FF]/10 to-[#5A7FD8]/10 border border-[#7595FF]/20 rounded-lg"
              variants={itemVariants}
            >
              <h2 className="text-2xl font-semibold text-white mb-4">
                Interested in Integrating?
              </h2>
              <p className="text-gray-400 mb-6">
                We're always looking for partnerships and integrations to expand the SmoothSend ecosystem.
                Whether you're a blockchain network, stablecoin issuer, or DeFi protocol, let's build together.
              </p>
              <a
                href="https://docs.smoothsend.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-[#7595FF] text-white rounded-lg font-semibold hover:bg-[#6984E8] transition-colors duration-300"
              >
                Check Out Our Docs
              </a>
            </motion.div>
          </motion.div>
        </div>
      </PageLayout>
    </PageTransition>
  );
}
