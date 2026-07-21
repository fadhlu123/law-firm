import { Hero } from "@/components/sections/Hero";
import { PracticeAreasPreview } from "@/components/sections/PracticeAreasPreview";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { StatsSection } from "@/components/sections/StatsSection";
import { AttorneysPreview } from "@/components/sections/AttorneysPreview";
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview";
import { ArticlesPreview } from "@/components/sections/ArticlesPreview";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { MapSection } from "@/components/sections/MapSection";
import { resolvePublicImage } from "@/lib/publicImage";

export default function Home() {
  const heroPrimaryImage = resolvePublicImage("/images/hero/primary.jpg");
  const heroSecondaryVideo = resolvePublicImage("/videos/firm-intro.mp4");
  const aboutPrimaryImage = resolvePublicImage("/images/about/primary.jpg");
  const aboutSecondaryImage = resolvePublicImage("/images/about/secondary.jpg");

  return (
    <>
      <Hero primaryImageSrc={heroPrimaryImage} secondaryVideoSrc={heroSecondaryVideo} />
      <AboutPreview primaryImageSrc={aboutPrimaryImage} secondaryImageSrc={aboutSecondaryImage} />
      <StatsSection />
      <PracticeAreasPreview />
      <WhyChooseUs />
      <AttorneysPreview />
      <TestimonialsPreview />
      <ArticlesPreview />
      <ConsultationBanner />
      <MapSection />
    </>
  );
}
