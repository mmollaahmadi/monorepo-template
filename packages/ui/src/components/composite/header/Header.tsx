import React from "react";
import {LocaleSwitcher} from "@workspace/ui/components/composite/LocaleSwitcher";

type HeaderProps = {
  locale: string;
    locales: string[];
};

const Header = ({locale, locales }: HeaderProps) => {
  return (
    <div className="h-[8vh] md:h-[10vh] w-full bg-white text-black flex justify-around gap-3 items-center">

        <LocaleSwitcher
            currentLocale={locale}
            locales={locales}
            pathWithoutLocale={"/en"}
            className="my-custom-class"
            linkProps={{ prefetch: false }} // example
        />
    </div>
  );
};
export default Header;
