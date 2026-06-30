export function getEnumInfo<
  TEnum extends string,
  TInfo extends Record<string, any>,
  K extends keyof TInfo,
>(value: TEnum, infoMap: Record<TEnum, TInfo>, key: K): TInfo[K] {
  return infoMap[value][key];
}

export function getEnumInfoArray<
  TEnum extends string,
  TInfo extends Record<string, any>,
  K extends keyof TInfo,
>(values: TEnum[], infoMap: Record<TEnum, TInfo>, key: K): TInfo[K][] {
  return values.map((value) => infoMap[value][key]);
}
