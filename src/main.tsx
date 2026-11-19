import { createRoot } from "react-dom/client";
import { LampContainer } from "@/components/ui/lamp";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";

const heroShapes = document.getElementById("hero-shapes");

if (heroShapes) {
  createRoot(heroShapes).render(
    <HeroGeometric decorative width={535} height={104} rotate={-12} y={12} />,
  );
}

const lamp = document.getElementById("delivery-lamp");

if (lamp) {
  createRoot(lamp).render(
    <LampContainer className="size-full min-h-0 rounded-none bg-transparent" />,
  );
}
