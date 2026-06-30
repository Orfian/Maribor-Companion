export enum Speed {
  WALK = "WALK",
  BURROW = "BURROW",
  CLIMB = "CLIMB",
  FLY = "FLY",
  SWIM = "SWIM",
}

export const SpeedInfo: Record<Speed, { label: string }> = {
  [Speed.WALK]: { label: "Walk" },
  [Speed.BURROW]: { label: "Burrow" },
  [Speed.CLIMB]: { label: "Climb" },
  [Speed.FLY]: { label: "Fly" },
  [Speed.SWIM]: { label: "Swim" },
};
