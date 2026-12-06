import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface SafeLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  readonly href: string;
  readonly external?: boolean;
  readonly children: ReactNode;
}

export function SafeLink({ href, external = false, children, ...rest }: SafeLinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}
