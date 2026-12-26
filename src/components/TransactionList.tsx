import type { Transaction } from "../types/transaction"
import { formatInr } from "../utils/formatInr"
import DeleteTransactionDialog from "./DeleteTransactionDialog"

type TransactionListProps = {
    transactions: Transaction[]
    onDelete: (id: string) => void
    onEdit: (transaction: Transaction) => void
    onSeeAll?: () => void
    onShowLess?: () => void
}

export default function TransactionList({
    transactions,
    onDelete,
    onEdit,
    onSeeAll,
    onShowLess,
}: TransactionListProps) {
    return (
        <section className="transaction-section">
            <div className="transaction-section-header">
                <h2 className="transaction-section-title">Recent Transactions</h2>
                {onSeeAll ? (
                    <button type="button" className="transaction-section-link" onClick={onSeeAll}>
                        See All
                    </button>
                ) : null}
                {onShowLess ? (
                    <button type="button" className="transaction-section-link" onClick={onShowLess}>
                        Show less
                    </button>
                ) : null}
            </div>
            <ul className="transaction-list">
                {transactions.map((transaction) => (
                    <li key={transaction.id}>
                        <article className="transaction-item">
                            <div className="transaction-item-main">
                                <p className="transaction-item-title">{transaction.title}</p>
                                <p className="transaction-item-meta">
                                    {transaction.category} • {transaction.date.slice(0, 10)}
                                </p>
                                {transaction.note ? (
                                    <p className="transaction-item-note">{transaction.note}</p>
                                ) : null}
                            </div>
                            <div className="transaction-item-side">
                                <p
                                    className={
                                        transaction.type === 'income'
                                            ? 'transaction-item-amount transaction-item-amount--income'
                                            : 'transaction-item-amount transaction-item-amount--expense'
                                    }
                                >
                                    {transaction.type === 'income' ? '+' : '−'} {formatInr(transaction.amount)}
                                </p>
                                <button
                                    type="button"
                                    className="transaction-edit"
                                    aria-label={`Edit ${transaction.title}`}
                                    onClick={() => onEdit(transaction)}
                                >
                                    Edit
                                </button>
                                <DeleteTransactionDialog
                                    transactionName={transaction.title}
                                    onDelete={() => onDelete(transaction.id)}
                                />
                            </div>
                        </article>
                    </li>
                ))}
            </ul>
        </section>
    )
}
