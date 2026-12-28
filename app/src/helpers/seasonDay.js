// A weekday or Sunday of the season ("Monday after the First Sunday of
// Christmas"): it names the day only when no feast is kept.
export function isSeasonDay(commemoration) {
  const rank = String(commemoration?.rank?.name || '');
  return rank === 'SUNDAY' || rank.includes('FERIA');
}
