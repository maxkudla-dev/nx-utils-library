export const toIso = (value: Date): string => value.toISOString();
export const toNullableIso = (value: Date | null): string | null => (value ? value.toISOString() : null);
