export function scoreBadgeClass(score: number | null | undefined): string {
  const s = score ?? 0;
  if (s >= 70)
    return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-900/50";
  if (s >= 50)
    return "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-900/50";
  return "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-900/50";
}

export function scoreLabel(score: number | null | undefined): string {
  const s = score ?? 0;
  if (s >= 80) return "Excelente";
  if (s >= 60) return "Bom";
  if (s >= 40) return "Medio";
  return "Baixo";
}

export function scoreColor(score: number | null | undefined): string {
  const s = score ?? 0;
  if (s >= 70) return "hsl(160 84% 39%)"; // accent / emerald
  if (s >= 50) return "hsl(38 92% 50%)"; // warning / amber
  return "hsl(347 77% 50%)"; // destructive / rose
}
