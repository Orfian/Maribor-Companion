import { z } from "zod";

import classJson from "@/assets/data/classes.json";
import { ClassSchema } from "@/schemas/ClassSchemas";

import type { Class, ClassResource, Subclass } from "@/types/ClassTypes";

import { updateFeatures } from "@/utils/updateFeatures";

let cachedClasses: Class[] | null = null;

export function getClasses(): Class[] {
  if (cachedClasses) {
    return cachedClasses;
  }

  cachedClasses = z.array(ClassSchema).parse(classJson);

  for (const clas of cachedClasses) {
    updateFeatures(
      clas.name,
      clas.features,
      clas.subclassLevels,
      clas.asiLevels,
    );
  }

  return cachedClasses;
}

export function clearClassCache() {
  cachedClasses = null;
}

export function getClassById(classId: string): Class | null {
  const classes = getClasses();
  return classes.find((clas) => clas.id === classId) || null;
}

export function getSubclassById(
  classId: string,
  subclassId: string,
): Subclass | null {
  const selectedClass = getClassById(classId);
  if (!selectedClass) return null;

  return (
    selectedClass.subclasses?.find((subclass) => subclass.id === subclassId) ||
    null
  );
}

export function getResourceById(
  classId: string,
  resourceId: string,
): ClassResource | null {
  const selectedClass = getClassById(classId);
  if (!selectedClass || !selectedClass.resources) return null;

  return (
    selectedClass.resources?.find((resource) => resource.id === resourceId) ||
    null
  );
}
