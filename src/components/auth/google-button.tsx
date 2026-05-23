"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import { Button } from "@/components/ui/button";

export function GoogleButton({ disabled }: { disabled?: boolean }) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      await signInWithGoogle();
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      onClick={handleClick}
      disabled={pending || disabled}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <span aria-hidden className="font-semibold">G</span>
      )}
      Continuar com Google
    </Button>
  );
}
