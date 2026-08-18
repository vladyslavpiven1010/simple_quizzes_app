export const trimString = (value: unknown): unknown =>
  typeof value === 'string' ? value.trim() : value;

export const trimStringArray = (value: unknown): unknown =>
  Array.isArray(value) ? value.map((item: unknown) => trimString(item)) : value;
