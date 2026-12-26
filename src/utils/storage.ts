import { seedTransactions } from '../data/seedTransactions'
import type { Transaction, TransactionType } from '../types/transaction'

export const TRANSACTIONS_STORAGE_KEY = 'expense-tracker.transactions'

function isTransactionType(value: unknown): value is TransactionType {
  return value === 'income' || value === 'expense'
}

function isTransaction(value: unknown): value is Transaction {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Record<string, unknown>
  const noteIsValid = record.note === undefined || typeof record.note === 'string'

  return (
    typeof record.id === 'string' &&
    record.id !== '' &&
    typeof record.title === 'string' &&
    typeof record.amount === 'number' &&
    Number.isFinite(record.amount) &&
    record.amount > 0 &&
    isTransactionType(record.type) &&
    typeof record.category === 'string' &&
    record.category !== '' &&
    typeof record.date === 'string' &&
    record.date !== '' &&
    noteIsValid
  )
}

export function copySeedTransactions(): Transaction[] {
  return seedTransactions.map((transaction) => ({ ...transaction }))
}

export function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(TRANSACTIONS_STORAGE_KEY)
    if (raw === null) {
      return copySeedTransactions()
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed) || !parsed.every(isTransaction)) {
      return copySeedTransactions()
    }

    return parsed
  } catch {
    return copySeedTransactions()
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions))
}
