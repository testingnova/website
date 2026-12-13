/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Header, Footer } from '@/src/components/Layout';
import { Hero } from '@/src/components/Hero';
import { Services } from '@/src/components/Services';
import { Products } from '@/src/components/Products';
import { Industries } from '@/src/components/Industries';
import { Pricing } from '@/src/components/Pricing';
import { FreeAudit } from '@/src/components/FreeAudit';
import { WhyUs } from '@/src/components/WhyUs';
import { FAQ } from '@/src/components/FAQ';
import { Contact } from '@/src/components/Contact';
import { CookieConsent } from '@/src/components/CookieConsent';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col font-sans selection:bg-brand-500 selection:text-white">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Services />
          <Products />
          <Industries />
          <Pricing />
          <FreeAudit />
          <div id="about">
            <WhyUs />
          </div>
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </MotionConfig>
  );
}
