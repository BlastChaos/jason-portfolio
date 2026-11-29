// Skill levels are an order, so they're drawn as a signal-strength meter rather than four colours.
export const proficency = {
  proficient: { level: 4 },
  intermediate: { level: 3 },
  familiar: { level: 2 },
  learning: { level: 1 },
};
export type Proficency = keyof typeof proficency;
export const LEVEL_COUNT = 4;
