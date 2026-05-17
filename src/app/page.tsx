import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { AdBanner } from "@/components/ads/AdBanner";
import { ImageCompressor } from "@/components/compressor/ImageCompressor";
import { PrivacySecuritySection } from "@/components/sections/PrivacySecuritySection";
import { FreeUnlimitedSection } from "@/components/sections/FreeUnlimitedSection";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <AdBanner slot="top-home" />
      <ImageCompressor />
      <AdBanner slot="mid-home" />
      <PrivacySecuritySection />
      <FreeUnlimitedSection />
    </PageShell>
  );
}
