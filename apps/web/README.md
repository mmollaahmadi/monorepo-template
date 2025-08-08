# i18n Usage (next-intl, App Router)

This app uses [next-intl](https://next-intl.js.org/) for internationalization with the Next.js App Router.

## Translation Files
- All locale files are in `public/locales/{en,fa}/footer.json` (add more as needed).

## Providers
- The `Providers` component wraps your app with `NextIntlProvider` in `layout.tsx`.

## Usage in Components
- Use the `useTranslations` hook from `next-intl` in client components:
  ```tsx
  import { useTranslations } from 'next-intl';
  const t = useTranslations();
  t('about_us');
  ```

## Adding/Editing Translations
- Edit the appropriate JSON file in the locale directory.

## Config
- See `next.config.ts` for i18n settings (only locales and defaultLocale).
