import type { TransactionType } from '../types/transaction'

export type FilterValue = 'all' | TransactionType

type SearchAndFiltersProps = {
    search: string
    filter: FilterValue
    onSearchChange: (value: string) => void
    onFilterChange: (value: FilterValue) => void
}

export default function SearchAndFilters({
    search,
    filter,
    onSearchChange,
    onFilterChange,
}: SearchAndFiltersProps) {
    return (
        <section className="search-filters">
            <input
                type="search"
                className="search-input"
                placeholder="Search transactions..."
                aria-label="Search transactions"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />

            <div className="filter-chips">
                <button
                    type="button"
                    className={filter === 'all' ? 'chip chip--active' : 'chip'}
                    aria-pressed={filter === 'all'}
                    onClick={() => onFilterChange('all')}
                >
                    All
                </button>
                <button
                    type="button"
                    className={filter === 'income' ? 'chip chip--active' : 'chip'}
                    aria-pressed={filter === 'income'}
                    onClick={() => onFilterChange('income')}
                >
                    Income
                </button>
                <button
                    type="button"
                    className={filter === 'expense' ? 'chip chip--active' : 'chip'}
                    aria-pressed={filter === 'expense'}
                    onClick={() => onFilterChange('expense')}
                >
                    Expense
                </button>
            </div>
        </section>
    )
}