import i18n, { type CustomTypeOptions } from "i18next";
import { initReactI18next } from "react-i18next";

import { languageDetectorPlugin } from "./languageDetectorPlugin";
import enCommon from "./locales/en/common.json";
import srCommon from "./locales/sr/common.json";

const INTL_NAMESPACE = {
  COMMON: "common",
} as const;

//* Add types for below in types/i18next.d.ts file
const resources = Object.freeze({
  en: {
    [INTL_NAMESPACE.COMMON]: enCommon,
  } as CustomTypeOptions["resources"],
  sr: {
    [INTL_NAMESPACE.COMMON]: srCommon,
  } as CustomTypeOptions["resources"],
});

i18n
  .use(initReactI18next)
  // @ts-ignore
  .use(languageDetectorPlugin)
  .init({
    compatibilityJSON: "v4",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
    resources,
  });

export { resources, INTL_NAMESPACE };
export default i18n;
