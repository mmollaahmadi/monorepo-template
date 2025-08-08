import {Locale, useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {use} from 'react';
import PageLayout from '@/components/PageLayout';
import {Button} from "@workspace/ui/components/button";

type Props = {
  params: Promise<{locale: Locale}>;
};

export default function IndexPage({params}: Props) {
  const {locale} = use(params);

  // Enable static rendering
  setRequestLocale(locale);

  const t = useTranslations('IndexPage');

  return (
      <PageLayout title={t('title')}>
          <div className="flex items-center justify-center min-h-svh">
              <div className="flex flex-col items-center justify-center gap-4">
                  <h1 className="text-2xl font-bold">Hello World</h1>
                  <Button size="sm">Button</Button>
              </div>
          </div>
          <p className="max-w-[590px]">
              {t.rich('description', {
                  code: (chunks) => (
                      <code className="font-mono text-white">{chunks}</code>
                  )
              })}
          </p>
      </PageLayout>
  );
}
