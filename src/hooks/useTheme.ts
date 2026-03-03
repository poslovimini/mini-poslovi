import { useTheme as useNextTheme } from "next-themes";

export type Themes = "light" | "dark" | "system";

const useTheme = (): {
  theme: Themes;
  changeTheme: (theme: Themes) => void;
  switchTheme: () => void;
} => {
  const { theme, setTheme, systemTheme } = useNextTheme();

  const currentTheme = theme === "system" ? systemTheme : theme;

  const handleSwitchTheme = () => {
    setTheme(currentTheme === "dark" ? "light" : "dark");
  };

  const handleChangeTheme = (newTheme: "light" | "dark" | "system") => {
    setTheme(newTheme);
  };

  return {
    theme: currentTheme as Themes,
    switchTheme: handleSwitchTheme,
    changeTheme: handleChangeTheme,
  };
};

export { useTheme };
