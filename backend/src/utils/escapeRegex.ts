/**
 * Escapes characters that have special meaning in regular expressions.
 * Helps prevent ReDoS (Regular Expression Denial of Service) and other pattern parsing errors.
 */
export const escapeRegex = (value: string): string => {
  return value.replace(/[/\-\\^$*+?.()|[\]{}]/g, '\\$&');
};
