export enum TimeUnit {
  ROUND = "ROUND",
  MINUTE = "MINUTE",
  HOUR = "HOUR",
  DAY = "DAY",
}

export const TimeUnitInfo: Record<TimeUnit, { label: string; plural: string }> =
  {
    [TimeUnit.ROUND]: { label: "Round", plural: "Rounds" },
    [TimeUnit.MINUTE]: { label: "Minute", plural: "Minutes" },
    [TimeUnit.HOUR]: { label: "Hour", plural: "Hours" },
    [TimeUnit.DAY]: { label: "Day", plural: "Days" },
  };
