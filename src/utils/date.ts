export function toDate(value: Date | string | null): Date | null {
  if (value && typeof value === 'object') return value;
  if (value && typeof value === 'string') return new Date(value);

  return null;
}
