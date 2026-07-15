import Link from "next/link";

type Variant = "default" | "jade";
type Size = "md" | "sm";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  wide?: boolean;
  className?: string;
  children: React.ReactNode;
};

function classes(variant: Variant, size: Size, wide?: boolean, extra = "") {
  return [
    "o-btn",
    variant === "jade" && "o-btn--jade",
    size === "sm" && "o-btn--sm",
    wide && "o-btn--wide",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant = "default",
  size = "md",
  wide,
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, wide, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "default",
  size = "md",
  wide,
  className,
  children,
  href,
  ...rest
}: CommonProps & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = classes(variant, size, wide, className);
  // Внешние ссылки — обычный <a>, внутренние — next/link
  if (/^https?:|^tel:|^mailto:/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
