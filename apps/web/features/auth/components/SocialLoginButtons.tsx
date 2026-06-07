"use client";

import { Chrome } from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";

export function SocialLoginButtons() {
  return (
    <div className="mt-5">
      <Button
        className="w-full"
        type="button"
        variant="outline"
        onClick={() => toast.info("Hubungkan Google Identity Services di environment production.")}
      >
        <Chrome className="mr-2 h-4 w-4" /> Login dengan Google
      </Button>
    </div>
  );
}