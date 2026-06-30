export enum Duration {
  INSTANTANEOUS = "INSTANTANEOUS",
  UNTIL_DISPELLED = "UNTIL_DISPELLED",
  TRIGGERED = "TRIGGERED",
  SPECIAL = "SPECIAL",
}

export const DurationInfo: Record<Duration, { label: string }> = {
  [Duration.INSTANTANEOUS]: { label: "Instantaneous" },
  [Duration.UNTIL_DISPELLED]: { label: "Until Dispelled" },
  [Duration.TRIGGERED]: { label: "Until Dispelled or Triggered" },
  [Duration.SPECIAL]: { label: "Special" },
};
