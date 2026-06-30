import { EntryType } from "@/types/EntryTypes";
import { Entry } from "@/enums";

import { formatJoinAnd } from "@/utils/formatters";
import { getArticle } from "@/utils/textHelpers";

export function updateFeatures(
  className: string,
  features: EntryType[][],
  subclassLevels: number[],
  asiLevels: number[],
): EntryType[][] {
  for (const [index, level] of asiLevels.entries()) {
    const isFirstLevel = index === 0;
    features[level - 1].unshift({
      type: Entry.FEATURE,
      name: "Ability Score Improvement",
      entries: [
        {
          type: Entry.TEXT,
          entries: [
            isFirstLevel
              ? `You gain a feat of your choice for which you qualify. You gain this feature again at ${className} levels ${formatJoinAnd(asiLevels.slice(1).map((level) => level.toString()))}.`
              : "You gain a feat of your choice for which you qualify.",
          ],
        },
      ],
    });
  }

  for (const [index, level] of subclassLevels.entries()) {
    const isFirstLevel = index === 0;
    features[level - 1].push({
      type: Entry.FEATURE,
      name: `${className} Subclass${isFirstLevel ? "" : " feature"}`,
      entries: [
        {
          type: Entry.TEXT,
          entries: [
            isFirstLevel
              ? `You gain ${getArticle(className)} ${className} subclass of your choice. A subclass is a specialization that grants you features at certain ${className} levels. For the rest of your career, you gain each of your subclass’s features that are of your ${className} level or lower.`
              : `You gain a feature granted by your ${className} subclass.`,
          ],
        },
      ],
    });
  }

  return features;
}
