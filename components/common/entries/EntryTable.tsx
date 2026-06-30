import React from "react";

import { EntryType } from "@/types/EntryTypes";
import Table from "@/components/common/Table";

export default function EntryTable({ entry }: { entry: EntryType }) {
  if (entry.type !== "TABLE") return null;

  return <Table name={entry.name} columns={entry.columns} />;
}
