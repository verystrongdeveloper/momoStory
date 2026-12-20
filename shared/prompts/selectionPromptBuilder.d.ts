export function buildSelectionPrompt(
  dialogHistory: { user: string; ai: string }[],
  senseiMode?: import('../senseiMode').SenseiMode,
  mainChar?: string,
): string;
