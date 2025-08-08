// packages/ui/components/LocaleSwitcher.tsx
import React from 'react';
import { Button } from '../button';
import { Link, LinkProps } from '../Link';

interface LocaleSwitcherProps {
    currentLocale: string;
    locales: string[];
    pathWithoutLocale: string; // The current path **without** the locale prefix, passed from app
    className?: string;
    linkProps?: Partial<LinkProps>;
}

export function LocaleSwitcher({
                                   currentLocale,
                                   locales,
                                   pathWithoutLocale,
                                   className,
                                   linkProps,
                               }: LocaleSwitcherProps) {
    return (
        <div className={`flex gap-2 ${className ?? ''}`}>
            {locales.map((locale) => (
                <Button
                    key={locale}
                    variant={locale === currentLocale ? 'default' : 'outline'}
                    asChild
                >
                    <Link href={`/${locale}${pathWithoutLocale}`} {...linkProps}>
                        {locale.toUpperCase()}
                    </Link>
                </Button>
            ))}
        </div>
    );
}
