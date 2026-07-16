import Link from "next/link";
import { cn } from "./cn";

// Эталон стекла из ТЗ §5.
// default — стеклянная поверхность, jade — единственная заливка акцентом.
// Рендерится как <Link>, если передан href, иначе как <button>.
type Variant = "default" | "jade";
type Size = "md" | "sm";

function classes(variant: Variant, size: Size, wide: boolean, className?: string) {
  return cn(
    "btn",
    variant === "jade" && "btn-jade",
    size === "sm" && "btn-sm",
    wide && "btn-wide",
    className,
  );
}

type ButtonOwnProps = {
  variant?: Variant;
  size?: Size;
  wide?: boolean;
  className?: string;
  children: React.ReactNode;
};

type LinkProps = ButtonOwnProps & { href: string } & Omit<
    React.ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;

type NativeProps = ButtonOwnProps & { href?: undefined } & Omit<
    React.ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export function Button(props: LinkProps): React.ReactElement;
export function Button(props: NativeProps): React.ReactElement;
export function Button({
  variant = "default",
  size = "md",
  wide = false,
  className,
  children,
  ...rest
}: LinkProps | NativeProps) {
  const cls = classes(variant, size, wide, className);

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as LinkProps;
    return (
      <Link href={href} className={cls} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as NativeProps;
  return (
    <button type="button" className={cls} {...buttonProps}>
      {children}
    </button>
  );
}
