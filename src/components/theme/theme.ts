export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "jobora-theme";

export const isTheme = (value: string | null): value is Theme => {
  return value === "light" || value === "dark";
};

export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var storageKey = "${THEME_STORAGE_KEY}";
    var storedTheme = window.localStorage.getItem(storageKey);
    var theme = storedTheme === "dark" ? "dark" : "light";
    var root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  } catch (error) {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
  }
})();
`;
