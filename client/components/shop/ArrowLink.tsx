import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "./icons";

interface ArrowLinkProps {
  to: string;
  children: string;
  variant?: "outline" | "inverse" | "text";
  className?: string;
}

export function ArrowLink({ to, children, variant = "text", className }: ArrowLinkProps) {
  return (
    <Button asChild variant={variant} size={variant === "text" ? "inline" : "cta"} className={className}>
      <Link to={to}>
        {children}
        <ArrowRightIcon />
      </Link>
    </Button>
  );
}
