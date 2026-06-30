export function stringToRGB(rgbString: string): string {
  const rgbValues = rgbString.split(" ").map((value) => Number(value));
  return rgbValues.length === 4
    ? `rgba(${rgbValues.join(", ")})`
    : `rgb(${rgbValues.join(", ")})`;
}
