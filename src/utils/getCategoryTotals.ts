import type { Transaction } from '../types/transaction'

export type CategoryTotal = {
  category: string
  amount: number
}

export function getCategoryTotals(transactions: Transaction[]): CategoryTotal[] {
  const totals = new Map<string, number>()

  for (const transaction of transactions) {
    if (transaction.type !== 'expense') {
      continue
    }
    const current = totals.get(transaction.category) ?? 0
    totals.set(transaction.category, current + transaction.amount)
  }

  return [...totals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((left, right) => right.amount - left.amount)
}
