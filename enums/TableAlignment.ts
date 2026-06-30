export enum TableAlignment {
  LEFT = "LEFT",
  CENTER = "CENTER",
  RIGHT = "RIGHT",
}

export const TableAlignmentInfo: Record<
  TableAlignment,
  {
    flex: "flex-start" | "center" | "flex-end";
    text: "left" | "center" | "right";
  }
> = {
  [TableAlignment.LEFT]: { flex: "flex-start", text: "left" },
  [TableAlignment.CENTER]: { flex: "center", text: "center" },
  [TableAlignment.RIGHT]: { flex: "flex-end", text: "right" },
};
