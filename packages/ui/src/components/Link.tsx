// packages/ui/components/Link.tsx
import React, { ReactNode } from 'react';

export interface LinkProps {
    href: string;
    children: ReactNode;
    // optionally, other props like className, target, etc
    [key: string]: any;
}

// Minimal: just renders <a> for now
export function Link({ href, children, ...props }: LinkProps) {
    return (
        <a href={href} {...props}>
            {children}
        </a>
    );
}
