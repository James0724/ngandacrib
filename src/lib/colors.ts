export const colors = {
  main: "#d1b439",
  mainDark: "#c0a332",
  mainBright: "#fccf06",
  highlight: "#f3f0e6",
  primary: "#0a0a0a",
  inverse: "#f7f8fa",
  surface: "#faf9f6",
  footer: "#151a22",
  bgMuted: "#cbd5e1",
  bgDark: "#18174f",
} as const;

export type ColorKey = keyof typeof colors;
