export type Theme = "dark" | "light";

export const STORAGE_KEY = "theme";

export const DEFAULT_THEME: Theme = "dark";

export const INLINE_THEME_SCRIPT = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme !== 'dark' && theme !== 'light') {
      theme = 'dark';
    }
    document.documentElement.className = theme;
  } catch (e) {
    document.documentElement.className = 'dark';
  }
})();
`;
