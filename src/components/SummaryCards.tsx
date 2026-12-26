import { formatInr } from '../utils/formatInr'

type SummaryCardsProps = {
    totalBalance: number
    totalIncome: number
    totalExpenses: number
}

export default function SummaryCards({ totalBalance, totalIncome, totalExpenses }: SummaryCardsProps) {
    return (
        <section className="summary">
            <article className="summary-card">
                <p className="summary-label">Total Balance</p>
                <p className="summary-value">{formatInr(totalBalance)}</p>
            </article>

            <article className="summary-card summary-card--income">
                <p className="summary-label">Total Income</p>
                <p className="summary-value summary-value--income">
                    {formatInr(totalIncome)}
                </p>
            </article>

            <article className="summary-card summary-card--expense">
                <p className="summary-label">Total Expenses</p>
                <p className="summary-value summary-value--expense">
                    {formatInr(totalExpenses)}
                </p>
            </article>
        </section>
    )
}
