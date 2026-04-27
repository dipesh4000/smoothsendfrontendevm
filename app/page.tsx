"use client";

import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/footer";
import { ClientOnly } from "@/components/ui/client-only";
import { StatusNotification } from "@/components/status-notification";

export default function Home() {
  return (
    <PageTransition>
      <PageLayout>
        <ClientOnly>
          <StatusNotification />
        </ClientOnly>
        <HeroSection />
        <FeatureGrid />
        <CTASection />
        <Footer />
      </PageLayout>
    </PageTransition>
  );
}
