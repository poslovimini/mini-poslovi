import { STORAGE_KEYS } from "@/utils/constants/storage-keys";
import LocalStorageUtil from "@/utils/local-storage";

/**
 * Custom plugin to detect the preferred language of the user
 * @see https://www.i18next.com/misc/creating-own-plugins#languagedetector
 */
const languageDetectorPlugin = {
  async: true,
  type: "languageDetector",

  init: () => {},

  cacheUserLanguage(language: string) {
    try {
      // save a user's language choice in Async storage
      LocalStorageUtil.setItem(STORAGE_KEYS.LANGUAGE, language.toLowerCase());
    } catch (error) {
      console.error("i18n:", "Error setting language");
    }
  },

  detect(callback: (lang: string) => void) {
    try {
      const language: string =
        LocalStorageUtil.getItem(STORAGE_KEYS.LANGUAGE) ?? "en";
      if (language) {
        // if language was stored before, use this language in the app
        return callback(language.toLowerCase());
      }
      // if language was not stored yet, use "en"
      return callback("en");
    } catch (error) {
      console.error("i18n:", "Error reading language");
    }
  },
};

export { languageDetectorPlugin };
