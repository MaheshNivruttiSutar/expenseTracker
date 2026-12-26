import type { Transaction } from '../types/transaction'

function csvCell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value
  return `"${safe.replaceAll('"', '""')}"`
}

export function transactionsToCsv(transactions: Transaction[]): string {
  const header = ['id', 'title', 'amount', 'type', 'category', 'date', 'note']
  const rows = transactions.map((transaction) =>
    [
      transaction.id,
      transaction.title,
      String(transaction.amount),
      transaction.type,
      transaction.category,
      transaction.date,
      transaction.note ?? '',
    ]
      .map(csvCell)
      .join(','),
  )
  return [header.join(','), ...rows].join('\n')
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
