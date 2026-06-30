export function getArticle(word: string) {
  const vowels = ["a", "e", "i", "o", "u"];
  const firstChar = word.toLowerCase().charAt(0);
  if (vowels.includes(firstChar)) {
    return "an";
  }
  return "a";
}

export function getNumberSuffix(n: number) {
  const lastTwoDigits = n % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
    return "th";
  }
  const lastDigit = n % 10;
  switch (lastDigit) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}
