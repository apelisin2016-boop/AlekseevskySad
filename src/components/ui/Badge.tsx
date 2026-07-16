import { cn } from "./cn";

// Бейдж наличия. Два состояния и никаких других:
// stock — нефрит, order — мягкое золото (--warn). Красного в системе нет.
export function Badge({
  variant,
  children,
  className,
}: {
  variant: "stock" | "order";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn("badge", variant === "stock" ? "badge-stock" : "badge-order", className)}
    >
      {children}
    </span>
  );
}
