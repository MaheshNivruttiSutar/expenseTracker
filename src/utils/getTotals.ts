import type { Transaction } from '../types/transaction'

export function getTotals(transactions: Transaction[]) {
    const totalIncome = transactions.filter(transaction => transaction.type === 'income').reduce((acc, transaction) => acc + transaction.amount, 0)
    const totalExpenses = transactions.filter(transaction => transaction.type === 'expense').reduce((acc, transaction) => acc + transaction.amount, 0)
    const totalBalance = totalIncome - totalExpenses

    return { totalIncome, totalExpenses, totalBalance }
}