/**
 * LED colors and the moments they stand for. One source of truth for the
 * taps story and the use-case list. Every moment uses only signals the band
 * and phone can actually know (CLAUDE.md §3b).
 */
export const LED = {
  agent: "#3cc49a", // green: an agent finished
  meeting: "#d9c44a", // yellow: something on your calendar soon
  leave: "#e0705a", // coral: time to leave
  nearby: "#e3a13f", // amber: an errand near where you are
  message: "#d77aa8", // pink: a message from someone you picked
  listening: "#eef1f5", // white: listening after a triple tap
  move: "#4fc2cf", // cyan: you've been still a long time
  life: "#6f8fd6", // blue: Life mode
  winddown: "#9b85d9", // violet: wind down for sleep
  off: "off", // paused
} as const;

export type LedKey = keyof typeof LED;
