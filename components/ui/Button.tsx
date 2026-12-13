import Image from "next/image";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "accent" | "outline" | "light";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  showIcon?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  ariaLabel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-inverse text-text-inverse hover:bg-inverse/90",
  accent: "bg-accent text-on-accent hover:bg-accent/90",
  outline:
    "border-[1.5px] border-border bg-transparent text-primary hover:bg-surface",
  light: "bg-surface text-primary hover:bg-surface/90",
};

const ICON_CIRCLE_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent",
  accent: "bg-inverse text-text-inverse",
  outline: "bg-inverse text-text-inverse",
  light: "bg-inverse text-text-inverse",
};

export function Button({
  variant = "primary",
  showIcon = true,
  icon,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const paddingClasses = showIcon
    ? "pl-6 pr-2 py-2"
    : "px-6 py-[14px]";

  const classes = `inline-flex items-center justify-center gap-[14px] rounded-full text-[15px] font-medium leading-[1.2] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${paddingClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showIcon && (
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-full ${ICON_CIRCLE_CLASSES[variant]}`}
          aria-hidden="true"
        >
          {icon ?? (
            <Image
              src={
                variant === "primary"
                  ? "/icons/button-arrow-dark.svg"
                  : "/icons/button-arrow-light.svg"
              }
              alt=""
              width={16}
              height={16}
              className={variant === "primary" ? undefined : "dark:invert"}
            />
          )}
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link href={rest.href} aria-label={rest.ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
