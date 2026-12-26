import SummaryCards from './SummaryCards'
import { formatInr } from '../utils/formatInr'
import { getCategoryTotals } from '../utils/getCategoryTotals'
import type { Transaction } from '../types/transaction'

type StatsScreenProps = {
  transactions: Transaction[]
  totalBalance: number
  totalIncome: number
  totalExpenses: number
}

export default function StatsScreen({
  transactions,
  totalBalance,
  totalIncome,
  totalExpenses,
}: StatsScreenProps) {
  const categories = getCategoryTotals(transactions)
  const largestAmount = categories[0]?.amount ?? 0

  return (
    <>
      <h2 className="screen-title">Stats</h2>
      <SummaryCards
        totalBalance={totalBalance}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
      />
      <h3 className="screen-subtitle">Spending by category</h3>
      {categories.length === 0 ? (
        <p className="no-results">Add an expense to see spending by category.</p>
      ) : (
        <ul className="stats-list">
          {categories.map((category) => {
            const width = largestAmount === 0 ? 0 : (category.amount / largestAmount) * 100
            const share = totalExpenses === 0 ? 0 : Math.round((category.amount / totalExpenses) * 100)

            return (
              <li key={category.category} className="stats-row">
                <div className="stats-row-header">
                  <p className="stats-category">{category.category}</p>
                  <p className="stats-amount">
                    {formatInr(category.amount)} · {share}%
                  </p>
                </div>
                <div className="stats-bar-track">
                  <div className="stats-bar-fill" style={{ width: `${width}%` }} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
