import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const variantClasses: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-muted/70",
};

const sizeClasses: Record<Size, string> = {
  md: "",
  sm: "px-4 py-2 text-[13px]",
};

interface LinkButtonProps {
  href: string;
  external?: boolean;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

interface NativeButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  href?: undefined;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const classes = cn(variantClasses[variant], sizeClasses[size], props.className);

  if ("href" in props && props.href) {
    const { href, external, children } = props;
    const isExternal = external ?? (href.startsWith("http") || href.startsWith("mailto:"));

    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, href: _h, children, ...rest } =
    props as NativeButtonProps;

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
