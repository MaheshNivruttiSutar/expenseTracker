import { useState } from 'react'
import Header from './components/Header'
import BottomNav, { type AppScreen } from './components/BottomNav'
import SummaryCards from './components/SummaryCards'
import { getTotals } from './utils/getTotals'
import TransactionList from './components/TransactionList'
import SearchAndFilters, { type FilterValue } from './components/SearchAndFilters'
import AddTransactionModal from './components/AddTransactionModal'
import EmptyState from './components/EmptyState'
import StatsScreen from './components/StatsScreen'
import ProfileScreen from './components/ProfileScreen'
import { copySeedTransactions, loadTransactions, saveTransactions } from './utils/storage'
import {
  loadGoals,
  loadProfile,
  loadTheme,
  saveGoals,
  saveProfile,
  saveTheme,
  type FinancialGoal,
  type ThemePreference,
  type TrackerProfile,
} from './utils/profileStorage'
import type { Transaction } from './types/transaction'

const RECENT_TRANSACTION_LIMIT = 4

type FormState =
  | { mode: 'closed' }
  | { mode: 'add' }
  | { mode: 'edit'; transaction: Transaction }

function App() {
  const [transactions, setTransactions] = useState(loadTransactions)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterValue>('all')
  const [showAll, setShowAll] = useState(false)
  const [screen, setScreen] = useState<AppScreen>('home')
  const [form, setForm] = useState<FormState>({ mode: 'closed' })
  const [saveError, setSaveError] = useState(false)
  const [profile, setProfile] = useState(loadProfile)
  const [goals, setGoals] = useState(loadGoals)
  const [theme, setTheme] = useState(loadTheme)

  const { totalBalance, totalIncome, totalExpenses } = getTotals(transactions)

  const isFiltering = search.trim() !== '' || filter !== 'all'
  const matchingTransactions = transactions.filter((transaction) => {
    const matchesFilter = filter === 'all' || transaction.type === filter
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    return matchesFilter && matchesSearch
  })
  const visibleTransactions = showAll || isFiltering
    ? matchingTransactions
    : matchingTransactions.slice(0, RECENT_TRANSACTION_LIMIT)
  const hasHiddenTransactions = matchingTransactions.length > visibleTransactions.length

  function persist(next: Transaction[]) {
    try {
      saveTransactions(next)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  function openAdd() {
    setForm({ mode: 'add' })
  }

  function openEdit(transaction: Transaction) {
    setForm({ mode: 'edit', transaction })
  }

  function closeForm() {
    setForm({ mode: 'closed' })
  }

  function handleSave(transaction: Transaction) {
    const exists = transactions.some((item) => item.id === transaction.id)
    const next = exists
      ? transactions.map((item) => (item.id === transaction.id ? transaction : item))
      : [transaction, ...transactions]
    setTransactions(next)
    persist(next)
  }

  function handleDelete(id: string) {
    const next = transactions.filter((transaction) => transaction.id !== id)
    setTransactions(next)
    persist(next)

    if (next.length === 0) {
      setSearch('')
      setFilter('all')
      setShowAll(false)
    }
  }

  function resetListView() {
    setSearch('')
    setFilter('all')
    setShowAll(false)
  }

  function handleClearAll() {
    setTransactions([])
    persist([])
    resetListView()
  }

  function handleRestoreDemo() {
    const next = copySeedTransactions()
    setTransactions(next)
    persist(next)
    resetListView()
  }

  function storeProfile(next: TrackerProfile) {
    setProfile(next)
    try {
      saveProfile(next)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  function storeGoals(next: FinancialGoal[]) {
    setGoals(next)
    try {
      saveGoals(next)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  function storeTheme(next: ThemePreference) {
    setTheme(next)
    try {
      saveTheme(next)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  return (
    <div className="app" data-theme={theme}>
      <Header />
      <main className="home">
        {saveError && (
          <p className="save-error" role="alert">
            Couldn&apos;t save on this device. Changes will be lost if you refresh.
          </p>
        )}
        {screen === 'home' && (
          <>
            <SummaryCards
              totalBalance={totalBalance}
              totalIncome={totalIncome}
              totalExpenses={totalExpenses}
            />
            {transactions.length === 0 ? (
              <EmptyState onAdd={openAdd} />
            ) : (
              <>
                <SearchAndFilters
                  search={search}
                  filter={filter}
                  onSearchChange={setSearch}
                  onFilterChange={setFilter}
                />
                {matchingTransactions.length === 0 ? (
                  <section className="transaction-section">
                    <h2 className="transaction-section-title">Recent Transactions</h2>
                    <p className="no-results">No transactions match these filters.</p>
                  </section>
                ) : (
                  <TransactionList
                    transactions={visibleTransactions}
                    onDelete={handleDelete}
                    onEdit={openEdit}
                    onSeeAll={hasHiddenTransactions ? () => setShowAll(true) : undefined}
                    onShowLess={
                      showAll && !isFiltering && transactions.length > RECENT_TRANSACTION_LIMIT
                        ? () => setShowAll(false)
                        : undefined
                    }
                  />
                )}
              </>
            )}
          </>
        )}
        {screen === 'stats' && (
          <StatsScreen
            transactions={transactions}
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen
            profile={profile}
            goals={goals}
            theme={theme}
            transactions={transactions}
            onProfileChange={storeProfile}
            onGoalsChange={storeGoals}
            onThemeChange={storeTheme}
            onClearAll={handleClearAll}
            onRestoreDemo={handleRestoreDemo}
          />
        )}
      </main>
      <BottomNav screen={screen} onScreenChange={setScreen} />
      {screen !== 'profile' && (
        <button
          type="button"
          className="fab"
          aria-label="Add transaction"
          onClick={openAdd}
        >
          +
        </button>
      )}
      {form.mode !== 'closed' && (
        <div className="modal-overlay">
          <AddTransactionModal
            initialTransaction={form.mode === 'edit' ? form.transaction : undefined}
            onClose={closeForm}
            onSave={handleSave}
          />
        </div>
      )}
    </div>
  )
}

export default App
