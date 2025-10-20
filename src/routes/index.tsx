import CryptoCoins from "@/components/CryptoCoins";
import HeroSection from "@/components/HeroSection";
import Solution from "@/components/Solution";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <HeroSection />
      <CryptoCoins />
      <Solution />
    </>
  );
}
