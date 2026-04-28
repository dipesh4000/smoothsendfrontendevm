"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { ClientOnly } from "@/components/ui/client-only";
import { StatusNotification } from "@/components/status-notification";
import { containerVariants, itemVariants } from "@/lib/animations";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";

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



export default function DocsPage() {
  return (
    <PageTransition>
      <PageLayout>
        <ClientOnly>
          <StatusNotification />
        </ClientOnly>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 max-w-[1280px]">
          {/* Page Header */}
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="mb-16 max-w-2xl"
          >
            <motion.h1
              className="text-5xl sm:text-6xl font-display font-bold mb-6 text-foreground tracking-tight"
              variants={itemVariants}
            >
              Documentation
            </motion.h1>
            <motion.p
              className="text-lg text-textSecondary leading-relaxed"
              variants={itemVariants}
            >
              Everything you need to get started with SmoothSend. From basic concepts to advanced integration patterns.
            </motion.p>
          </motion.div>

          {/* Doc Sections Bento Grid */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <BentoGrid>
              {docSections.map((section, index) => {
                // Determine spans to create an interesting bento layout instead of standard grid
                // e.g. alternate between 8-col and 4-col, or use 4-cols
                const span = (index % 3 === 0) ? 6 : 3;

                return (
                  <BentoCard 
                    key={index} 
                    colSpan={span === 6 ? 6 : 3} 
                    className="group flex flex-col justify-between cursor-pointer hover:bg-surface/80"
                  >
                    <a href={section.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" />
                    
                    <div className="relative z-0">
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {section.title}
                      </h3>
                      <p className="text-textSecondary text-sm mb-6 max-w-sm">
                        {section.description}
                      </p>

                      <ul className="space-y-3">
                        {section.items.slice(0, span === 6 ? 4 : 2).map((item, itemIndex) => (
                          <li key={itemIndex} className="text-sm font-medium text-textSecondary flex items-center">
                            <span className="text-primary/50 mr-3">→</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-0 mt-8 flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">Explore Docs</span>
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-all duration-300 transform group-hover:translate-x-1">
                        ↗
                      </div>
                    </div>
                  </BentoCard>
                );
              })}

              {/* Support / Quick Links Bento Card */}
              <BentoCard colSpan={12} className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 flex flex-col md:flex-row items-center justify-between p-8 md:p-12 mt-8">
                <div className="max-w-xl mb-8 md:mb-0">
                  <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    Need Developer Support?
                  </h2>
                  <p className="text-textSecondary text-lg">
                    Can't find what you're looking for? Check out our full documentation site or join our community Discord.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                  <a href="https://docs.smoothsend.xyz" target="_blank" rel="noopener noreferrer">
                    <button className="w-full sm:w-auto px-8 py-4 bg-primary text-surface rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25">
                      Full Docs
                    </button>
                  </a>
                  <a href="https://discord.gg/smoothsend" target="_blank" rel="noopener noreferrer">
                    <button className="w-full sm:w-auto px-8 py-4 border border-border bg-surface text-foreground rounded-full font-bold text-lg transition-all hover:border-primary hover:text-primary hover:scale-105 active:scale-95">
                      Join Discord
                    </button>
                  </a>
                </div>
              </BentoCard>

            </BentoGrid>
          </motion.div>
        </div>
      </PageLayout>
    </PageTransition>
  );
}
