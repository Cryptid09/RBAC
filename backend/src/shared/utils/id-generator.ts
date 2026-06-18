import crypto from 'crypto';

export function generateId(prefix: string = ''): string {
  return `${prefix}${crypto.randomUUID()}`;
}
