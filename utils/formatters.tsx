export const formatJoinAnd = (choices: string[]): string => {
  if (!choices || choices.length === 0) return "None";
  if (choices.length === 1) return choices[0];
  if (choices.length === 2) return choices.join(" and ");
  return (
    choices.slice(0, -1).join(", ") + ", and " + choices[choices.length - 1]
  );
};

export const formatJoinOr = (choices: string[]): string => {
  if (!choices || choices.length === 0) return "None";
  if (choices.length === 1) return choices[0];
  if (choices.length === 2) return choices.join(" or ");
  return (
    choices.slice(0, -1).join(", ") + ", or " + choices[choices.length - 1]
  );
};

export const formatEquipment = (equipment: string[][]): string => {
  if (!equipment || equipment.length === 0) return "None";

  const letters = equipment.map((_, index) => String.fromCharCode(65 + index));
  const formattedOptions = equipment.map((items, index) => {
    const letter = letters[index];
    return `(${letter}) ${formatJoinAnd(items)}`;
  });

  const letterList = formatJoinOr(letters);
  return `Choose ${letterList}: ${formattedOptions.slice(0, -1).join("; ") + "; or " + formattedOptions[formattedOptions.length - 1]}`;
};
