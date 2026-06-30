export enum Size {
  TINY = "TINY",
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
  HUGE = "HUGE",
  GARGANTUAN = "GARGANTUAN",
}

export const SizeInfo: Record<Size, { label: string; hitDie: number }> = {
  [Size.TINY]: { label: "Tiny", hitDie: 4 },
  [Size.SMALL]: { label: "Small", hitDie: 6 },
  [Size.MEDIUM]: { label: "Medium", hitDie: 8 },
  [Size.LARGE]: { label: "Large", hitDie: 10 },
  [Size.HUGE]: { label: "Huge", hitDie: 12 },
  [Size.GARGANTUAN]: { label: "Gargantuan", hitDie: 20 },
};
