import { HeroGeometric } from "@/components/ui/shape-landing-hero";

const settings = { rotate: 12, width: 600, height: 140, y: 15 };

export default function HeroGeometricDemo(props: Partial<typeof settings>) {
  return <HeroGeometric {...settings} {...props} />;
}
