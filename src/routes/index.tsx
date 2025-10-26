import Banner from "@/components/Banner";
import CryptoCoins from "@/components/CryptoCoins";
import HeroSection from "@/components/HeroSection";
import Services from "@/components/Services";
import Solution from "@/components/Solution";
import WhyChoose from "@/components/WhyChoose";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <HeroSection />
      <CryptoCoins />
      <WhyChoose />
      <Solution />
      <Banner />
      <Services />
    </>
  );
}
