import type { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section id={id} className={`pb-16 md:pb-24 ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="flex flex-col gap-3">
        {eyebrow && (
          <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-secondary">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-[44px] leading-[1.05] tracking-[-1.1px] text-primary md:text-[72px] md:tracking-[-1.44px]">
          {title}
        </h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
