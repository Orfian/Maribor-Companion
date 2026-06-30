export function getTextWidth(
  text: string,
  fontSize: number,
  ratio: number,
  padding: number,
): number {
  return Math.ceil(text.length * fontSize * ratio + padding);
}

export function getLongestString(array: string[]): string {
  if (!array || array.length === 0) {
    return "";
  }

  return array.reduce((longest, current) => {
    return current.length > longest.length ? current : longest;
  }, "");
}

export function getArraySum(array: number[]): number {
  if (!array || array.length === 0) {
    return 0;
  }

  return array.reduce((sum, val) => {
    return sum + val;
  }, 0);
}
