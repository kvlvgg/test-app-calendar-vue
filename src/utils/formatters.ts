export function capitalize(value: string) {
  if (value.length === 0) return value;

  const [first, ...rest] = value;
  return `${first!.toUpperCase()}${rest.join('')}`;
}
