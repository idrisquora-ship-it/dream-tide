"use client";

import { useAIStore } from "@/stores/aiStore";
import { Button } from "@/components/ui/Button";

type ActivationButtonProps = {
  size?: "md" | "lg";
};

export function ActivationButton({ size = "lg" }: ActivationButtonProps) {
  const { activate, hasActivated, phase } = useAIStore();

  const handleClick = () => {
    if (hasActivated) {
      useAIStore.getState().openPanel();
      return;
    }
    activate();
  };

  const label =
    phase === "gathering" || phase === "forming"
      ? "Awakening..."
      : hasActivated
        ? "Open AI Guide"
        : "Ask Dreamtide AI";

  return (
    <Button
      variant="outline"
      size={size}
      onClick={handleClick}
      disabled={phase === "gathering" || phase === "forming"}
    >
      {label}
    </Button>
  );
}
