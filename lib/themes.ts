/** Colours for the placeholder thumbnail. Edit these or add your own. */
export const themes = {
  sunset: { from: "#ffb56b", to: "#ff6f91" },
  ocean: { from: "#7ad7f0", to: "#3d6fd6" },
  lavender: { from: "#c6a4ff", to: "#6b4bc4" },
  honey: { from: "#ffe27a", to: "#f2994a" },
  forest: { from: "#8ee6b0", to: "#1f8f7a" },
  berry: { from: "#ff9db8", to: "#8b3f8f" },
};

export type ThemeName = keyof typeof themes;
