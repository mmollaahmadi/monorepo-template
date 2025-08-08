'use client';

import Header from "@workspace/ui/components/composite/header";
import {locales} from "@/i18n/request"
export default function HeaderWrapper({locale}: {locale: string}) {

    return <Header locale={locale} locales={locales()} />;
}
