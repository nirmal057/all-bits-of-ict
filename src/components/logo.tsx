
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("font-light", className)}>
        <span className="tracking-tight">All bits of </span>
        <span className="tracking-tight font-bold text-primary">ICT</span>
    </div>
  );
}
