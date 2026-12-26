export function formatInr(amount: number): string {
  const formatted = Math.abs(amount).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })
  return amount < 0 ? `−₹${formatted}` : `₹${formatted}`
}
