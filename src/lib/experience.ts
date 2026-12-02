export const CAREER_START_DATE = new Date(2022, 6, 1); // Jul 1, 2022 (month is 0-indexed)

export function getExperienceYearsValue(now = new Date()): number {
  const totalMonths =
    (now.getFullYear() - CAREER_START_DATE.getFullYear()) * 12 +
    (now.getMonth() - CAREER_START_DATE.getMonth());

  const monthAdjustment = now.getDate() >= CAREER_START_DATE.getDate() ? 0 : -1;
  const validMonths = Math.max(totalMonths + monthAdjustment, 0);

  return validMonths / 12;
}

/** Whole years, e.g. "4+". Computed on the server so crawlers and link previews see the real value. */
export function getExperienceYearsLabel(now = new Date()): string {
  return `${Math.floor(getExperienceYearsValue(now))}+`;
}
