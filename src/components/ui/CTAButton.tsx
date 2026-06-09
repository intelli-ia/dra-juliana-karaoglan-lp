"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTAButtonProps {
  href: string;
  label: string;
  target?: string;
  rel?: string;
  className?: string;
  size?: "sm" | "default" | "lg";
  variant?: "gold" | "outline" | "ghost";
}

export function CTAButton({
  href,
  label,
  target,
  rel,
  className = "",
  size = "default",
  variant = "gold",
}: CTAButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href} target={target} rel={rel}>
        {label}
        <ArrowRight className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </Link>
    </Button>
  );
}
