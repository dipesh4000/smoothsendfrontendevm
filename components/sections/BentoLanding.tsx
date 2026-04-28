import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { GaslessTransferWidget } from "@/components/gasless-transfer-widget";
import { Typewriter } from "@/components/ui/typewriter";
import { ArrowRight, Cpu, Lock, Layers } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";

// Custom Premium Icons to replace generic ones
const Icons = {
  Wallet: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 7H5C3.89543 7 3 7.89543 3 9V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V9C21 7.89543 20.1046 7 19 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 11V5C3 3.89543 3.89543 3 5 3H15L21 9V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="17.5" cy="13.5" r="1.5" fill="currentColor"/>
    </svg>
  ),
  Pulse: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12H6L9 3L15 21L18 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};

export function BentoLanding() {
  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative z-10 w-full max-w-[1280px]"
      >
        <BentoGrid>
          {/* Row 1 & 2: Hero & Visual */}
          <BentoCard colSpan={6} rowSpan={2} className="justify-between bg-gradient-to-br from-surface to-background relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
            
            <motion.div variants={itemVariants} className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/20 border border-primary/20">
                <span className="flex h-2 w-2 rounded-none bg-primary animate-pulse"></span>
                <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Protocol V2.4</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-white leading-[1.05]">
                Payments for <br />
                <span className="text-primary italic">
                  <Typewriter texts={["Developers", "Creatives", "Engineers", "Everyone"]} />
                </span>
              </h1>
              <p className="text-textSecondary text-lg max-w-md leading-relaxed font-sans">
                The world's most elegant gasless relayer. Send stablecoins across 5+ networks without holding native tokens.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="mt-12 flex items-center gap-4 relative z-10">
              <Link href="/transfer">
                <Button size="lg" className="group text-base font-bold px-10">
                  Execute Transfer
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </BentoCard>

          <BentoCard colSpan={6} rowSpan={2} hoverEffect={false} className="p-0 overflow-hidden relative group border-primary/10 bg-black/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(117,149,255,0.05),transparent)] z-0"></div>
            
            <div className="relative z-10 w-full h-full flex items-center justify-center p-6 md:p-8 lg:p-12">
              <div className="w-full max-w-md pointer-events-auto transform group-hover:scale-[1.02] transition-transform duration-700">
                <GaslessTransferWidget />
              </div>
            </div>
          </BentoCard>

          {/* Row 3: Feature Highlights */}
          <BentoCard colSpan={4} className="group border-primary/5 hover:border-primary/20 transition-all">
            <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-3">Modular Relayer</h3>
            <p className="text-textSecondary leading-relaxed">
              Our core infrastructure is built for sub-second execution across Base, Arbitrum, and Avalanche.
            </p>
          </BentoCard>

          <BentoCard colSpan={4} className="group border-primary/5 hover:border-primary/20 transition-all">
            <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-3">Self-Custodial</h3>
            <p className="text-textSecondary leading-relaxed">
              Never give up control. SmoothSend uses EIP-712 signatures to execute transactions without custody.
            </p>
          </BentoCard>

          <BentoCard colSpan={4} className="group border-primary/5 hover:border-primary/20 transition-all">
            <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-3">Multi-Asset</h3>
            <p className="text-textSecondary leading-relaxed">
              Unified support for USDC, USDT, and PYUSD across all EVM and Aptos ecosystems.
            </p>
          </BentoCard>

          {/* Row 4: New Statistics Section */}
          <BentoCard colSpan={8} className="flex flex-row items-center justify-around bg-gradient-to-r from-surface to-background/50 py-12">
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-white mb-2">99.9%</div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Uptime</div>
            </div>
            <div className="w-px h-16 bg-white/10 hidden md:block"></div>
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-white mb-2">0.2s</div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Latency</div>
            </div>
            <div className="w-px h-16 bg-white/10 hidden md:block"></div>
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-white mb-2">50k+</div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Transfers</div>
            </div>
          </BentoCard>

          <BentoCard colSpan={4} className="bg-primary/5 border-primary/20 flex flex-col justify-center gap-6 p-10">
            <div className="space-y-2">
              <h3 className="text-2xl font-display font-bold text-white">Scale with us.</h3>
              <p className="text-sm text-textSecondary">Join 500+ developers building gasless apps.</p>
            </div>
            <Link href="/docs">
                <Button variant="outline" className="w-full border-primary/20 hover:bg-primary hover:text-surface font-bold py-6 rounded-lg">
                  Get API Key
                </Button>
            </Link>
          </BentoCard>

          {/* Row 5: Ecosystem Section */}
          <BentoCard colSpan={12} className="relative overflow-hidden group min-h-[300px] flex flex-col justify-center items-center text-center">
             <div className="absolute inset-0 grid-pattern opacity-10 group-hover:opacity-20 transition-opacity"></div>
             <div className="relative z-10 space-y-8">
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-white max-w-2xl">
                  Built for the next generation of <span className="text-primary italic">Web3 Apps</span>.
                </h2>
                <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                   <div className="flex items-center gap-3 text-white font-display text-xl font-bold">
                      <Icons.Pulse /> Network A
                   </div>
                   <div className="flex items-center gap-3 text-white font-display text-xl font-bold">
                      <Icons.Pulse /> Network B
                   </div>
                   <div className="flex items-center gap-3 text-white font-display text-xl font-bold">
                      <Icons.Pulse /> Network C
                   </div>
                </div>
             </div>
          </BentoCard>
        </BentoGrid>
      </motion.div>
    </section>
  );
}
