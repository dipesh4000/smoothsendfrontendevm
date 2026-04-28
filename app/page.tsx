"use client";

import { PageTransition } from "@/components/layouts/PageTransition";
import { PageLayout } from "@/components/layouts/PageLayout";
import { BentoLanding } from "@/components/sections/BentoLanding";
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
        <BentoLanding />
        <Footer />
      </PageLayout>
    </PageTransition>
  );
}
