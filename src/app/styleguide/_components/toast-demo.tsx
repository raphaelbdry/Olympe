"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() => toast("Ordre enregistré", { description: "Exécution au cours de clôture du prochain jour de bourse." })}
    >
      Afficher une notification
    </Button>
  );
}
