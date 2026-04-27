"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { ClientOnly } from "@/components/ui/client-only";
import { StatusNotification } from "@/components/status-notification";
import { containerVariants, itemVariants } from "@/lib/animations";

const docSections = [
  {
    title: "Getting Started",
    description: "Learn the basics and set up your first gasless transfer.",
    items: [
      "Overview & Features",
      "Quick Start Guide",
      "Installation",
      "Configuration",
    ],
    link: "https://docs.smoothsend.xyz/getting-started",
  },
  {
    title: "API Reference",
    description: "Complete API documentation for developers.",
    items: [
      "Transfer API",
      "Network Endpoints",
      "Error Codes",
      "Rate Limits",
    ],
    link: "https://docs.smoothsend.xyz/api",
  },
  {
    title: "SDK Documentation",
    description: "Integrate our JavaScript/TypeScript SDK into your app.",
    items: [
      "@smoothsend/sdk",
      "Installation",
      "Usage Examples",
      "API Methods",
    ],
    link: "https://docs.smoothsend.xyz/sdk",
  },
  {
    title: "Smart Contracts",
    description: "Audit reports and contract addresses for all networks.",
    items: [
      "Contract Architecture",
      "Audit Reports",
      "Mainnet Addresses",
      "Testnet Addresses",
    ],
    link: "https://docs.smoothsend.xyz/contracts",
  },
  {
    title: "Security",
    description: "Security best practices and vulnerability disclosure.",
    items: [
      "Best Practices",
      "Vulnerability Disclosure",
      "Bug Bounty Program",
      "Security Audits",
    ],
    link: "https://docs.smoothsend.xyz/security",
  },
  {
    title: "FAQ",
    description: "Answers to frequently asked questions.",
    items: [
      "What are gas fees?",
      "How does the relayer work?",
      "Supported networks",
      "Pricing",
    ],
    link: "https://docs.smoothsend.xyz/faq",
  },
];

export const metadata = {
  title: "Documentation | SmoothSend",
  description: "Complete documentation for SmoothSend gasless transfers and SDK integration.",
};

export default function DocsPage() {
  return (
    <PageTransition>
      <PageLayout className="bg-gradient-to-b from-[#0B0C15] to-[#1E2030]">
        <ClientOnly>
          <StatusNotification />
        </ClientOnly>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Page Header */}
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
              Documentation
            </motion.h1>
            <motion.p
              className="text-lg text-gray-400 leading-relaxed"
              variants={itemVariants}
            >
              Everything you need to get started with SmoothSend. From basic concepts to advanced integration patterns.
            </motion.p>
          </motion.div>

          {/* Doc Sections Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {docSections.map((section, index) => (
              <motion.a
                key={index}
                href={section.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-[#1E2030] border border-[#2D3142] rounded-lg hover:border-[#7595FF]/50 transition-all duration-300 group cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#7595FF] transition-colors">
                  {section.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 min-h-[40px]">
                  {section.description}
                </p>

                {/* Items List */}
                <ul className="space-y-2 mb-4">
                  {section.items.slice(0, 2).map((item, itemIndex) => (
                    <li key={itemIndex} className="text-xs text-gray-500 flex items-center">
                      <span className="text-[#7595FF] mr-2">→</span>
                      {item}
                    </li>
                  ))}
                  {section.items.length > 2 && (
                    <li className="text-xs text-gray-500 italic">
                      + {section.items.length - 2} more
                    </li>
                  )}
                </ul>

                {/* Arrow */}
                <div className="text-[#7595FF] opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                  ↗
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="max-w-4xl mx-auto"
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
                Need Help?
              </h2>
              <p className="text-gray-400 mb-6">
                Can't find what you're looking for? Check out our full documentation site or join our community Discord.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://docs.smoothsend.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#7595FF] text-white rounded-lg font-semibold hover:bg-[#6984E8] transition-colors duration-300"
                >
                  Full Docs
                </a>
                <a
                  href="https://discord.gg/smoothsend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-[#7595FF] text-[#7595FF] rounded-lg font-semibold hover:bg-[#7595FF]/10 transition-colors duration-300"
                >
                  Join Discord
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </PageLayout>
    </PageTransition>
  );
}
