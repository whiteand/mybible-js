const NON_BIBLE_SUFFIXES = [
  ".commentaries.sqlite3",
  ".dictionary.sqlite3",
  ".subheadings.sqlite3",
  ".crossreferences.sqlite3",
  ".plan.sqlite3",
  ".devotions.sqlite3",
] as const;

export function isBibleModuleFilePath(filePath: string): boolean {
  const lowerPath = filePath.toLowerCase();
  if (!lowerPath.endsWith(".sqlite3")) return false;
  return !NON_BIBLE_SUFFIXES.some((suffix) => lowerPath.endsWith(suffix));
}

export function getBibleModuleId(filePath: string) {
  if (!isBibleModuleFilePath(filePath)) {
    throw new Error(`Invalid path: ${filePath}`);
  }
  const withoutExtension = filePath.replace(/\.sqlite3$/i, "");
  const segments = withoutExtension.split("/");
  return segments[segments.length - 1]!;
}
