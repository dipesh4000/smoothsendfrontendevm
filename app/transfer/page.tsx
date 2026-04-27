"use client";

import { motion } from "framer-motion";
import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { GaslessTransferWidget } from "@/components/gasless-transfer-widget";
import { ClientOnly } from "@/components/ui/client-only";
import { StatusNotification } from "@/components/status-notification";
import { itemVariants, containerVariants } from "@/lib/animations";

export const metadata = {
  title: "Gasless Transfer | SmoothSend",
  description: "Send USDC and USDT without paying gas fees across Aptos, Arbitrum, Base, and Avalanche.",
};

export default function TransferPage() {
  return (
    <PageTransition>
      <PageLayout className="bg-gradient-to-b from-[#0B0C15] to-[#1E2030]">
        <ClientOnly>
          <StatusNotification />
        </ClientOnly>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            className="max-w-2xl mx-auto"
            variants={containerVariants}
            initial="initial"
            animate="animate"
          >
            {/* Page Header */}
            <motion.div className="text-center mb-12" variants={itemVariants}>
              <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-white">
                Gasless Transfers
              </h1>
              <p className="text-lg text-gray-400">
                Send USDC and USDT across multiple blockchains without paying gas fees.
              </p>
            </motion.div>

            {/* Transfer Widget */}
            <motion.div variants={itemVariants}>
              <GaslessTransferWidget />
            </motion.div>

            {/* Info Section */}
            <motion.div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6" variants={containerVariants}>
              <motion.div
                className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-semibold text-white mb-2">🚀 How It Works</h3>
                <p className="text-gray-400">
                  Our relayer handles gas payments for your transaction. You only pay a small fee in the token you're sending.
                </p>
              </motion.div>

              <motion.div
                className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-semibold text-white mb-2">🔒 Secure & Reliable</h3>
                <p className="text-gray-400">
                  Built on audited smart contracts with enterprise-grade security and 99.9% uptime SLA.
                </p>
              </motion.div>

              <motion.div
                className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-semibold text-white mb-2">⚡ Instant Confirmation</h3>
                <p className="text-gray-400">
                  Sub-second finality across all supported networks. Your transactions confirm in a flash.
                </p>
              </motion.div>

              <motion.div
                className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-semibold text-white mb-2">🌐 Multi-Chain</h3>
                <p className="text-gray-400">
                  Available on Aptos, Arbitrum, Base, and Avalanche. Transfer across networks with ease.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </PageLayout>
    </PageTransition>
  );
}
