export function percentage(correct, total) {
  if (!Number.isInteger(correct) || !Number.isInteger(total) ||
      total <= 0 || correct < 0 || correct > total) {
    throw new RangeError('Use integer counts with 0 <= correct <= total and total > 0');
  }
  return Math.round((correct / total) * 100);
}
