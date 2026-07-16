import { cn } from "./cn";

// Надзаголовок-капс: 10.5px / .22em / uppercase / --mut.
export function Label({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "div";
}) {
  return <Tag className={cn("lab", className)}>{children}</Tag>;
}
