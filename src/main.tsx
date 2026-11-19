import { createRoot } from "react-dom/client";
import { LampContainer } from "@/components/ui/lamp";

const lamp = document.getElementById("delivery-lamp");

if (lamp) {
  createRoot(lamp).render(
    <LampContainer className="size-full min-h-0 rounded-none bg-transparent" />,
  );
}
