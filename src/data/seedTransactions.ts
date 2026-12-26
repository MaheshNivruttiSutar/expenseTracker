import type { Transaction } from "../types/transaction";

export const seedTransactions: Transaction[] = [
    {
        id: '1',
        title: 'Grocery Shopping',
        amount: 1250,
        type: 'expense',
        category: 'Food',
        date: '2026-08-14T10:30:00',
        note: 'Bought groceries for the week',
    },
    {
        id: '2',
        title: 'Salary',
        amount: 5000,
        type: 'income',
        category: 'Salary',
        date: '2026-08-01T09:00:00',
        note: 'Received salary for the month',
    },
    {
        id: '3',
        title: 'Rent',
        amount: 1500,
        type: 'expense',
        category: 'Rent',
        date: '2026-08-01T08:00:00',
        note: 'Paid rent for the month',
    },
    {
        id: '4',
        title: 'Dinner with Friends',
        amount: 300,
        type: 'expense',
        category: 'Entertainment',
        date: '2026-08-13T19:45:00',
        note: 'Had dinner with friends at the local restaurant',
    },
    {
        id: '5',
        title: 'Electricity Bill',
        amount: 100,
        type: 'expense',
        category: 'Utilities',
        date: '2026-08-11T14:15:00',
        note: 'Paid electricity bill for the month',
    }
]