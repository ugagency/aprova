"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function BuyCreditsButton() {
  return (
    <Button
      onClick={() =>
        toast.info("Compra via Stripe sera ativada no Sprint 9.")
      }
    >
      Comprar geracao ATS — R$ 4,90
    </Button>
  );
}
