import { TableColumn } from "@/types/HelperTypes";

export function splitColumns(
  columns: TableColumn[],
  maxSize: number,
): TableColumn[][] {
  const total = columns.length;
  const numChunks = Math.ceil(total / maxSize);
  const result: TableColumn[][] = [];
  const baseSize = Math.floor(total / numChunks);
  let extra = total % numChunks;

  let index = 0;
  for (let i = 0; i < numChunks; i++) {
    const currentChunkSize = baseSize + (extra > 0 ? 1 : 0);
    result.push(columns.slice(index, index + currentChunkSize));
    index += currentChunkSize;
    if (extra > 0) extra--;
  }

  return result;
}
