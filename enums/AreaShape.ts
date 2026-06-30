export enum AreaShape {
  CONE = "CONE",
  CUBE = "CUBE",
  CYLINDER = "CYLINDER",
  EMANATION = "EMANATION",
  LINE = "LINE",
  RADIUS = "RADIUS",
  SPHERE = "SPHERE",
  SQUARED = "SQUARED",
}

export const AreaShapeInfo: Record<AreaShape, { label: string }> = {
  [AreaShape.CONE]: { label: "Cone" },
  [AreaShape.CUBE]: { label: "Cube" },
  [AreaShape.CYLINDER]: { label: "Cylinder" },
  [AreaShape.EMANATION]: { label: "Emanation" },
  [AreaShape.LINE]: { label: "Line" },
  [AreaShape.RADIUS]: { label: "Radius" },
  [AreaShape.SPHERE]: { label: "Sphere" },
  [AreaShape.SQUARED]: { label: "²" },
};
