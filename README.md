# Expense Tracker

A small phone-shaped expense tracker that runs in the browser. You can record income and expenses, see totals, and keep the list after a refresh.

There is no server and no account. Data stays in this browser, on this device.

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app with hot reload |
| `npm run build` | Typecheck and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Screens

**Home** shows balance, income, and expenses from the full list. Search matches titles. All / Income / Expense filters the rows. The short list shows four transactions; **See All** shows the rest. **+** adds a transaction. **Edit** changes one. The trash icon deletes one after a confirmation. If the saved list is empty, the empty state replaces the list.

**Stats** uses that same full list. The bars are expenses grouped by category.

**Profile** shows a display name, email, member-since year, and plan label. Those are not a login. **Financial Goals** tracks saved amount against a target. **Theme** switches light and dark. **Export Data** downloads the transactions as CSV or JSON. **Help & Support** explains storage and can clear or restore the demo transactions. **Logout** does not delete data: there is no signed-in account.

Amounts are Indian rupees. The currency row stays on INR.

## Where data lives

`App.tsx` holds the transaction list in React state. Each add, edit, delete, clear, or restore writes that list to `localStorage`.

| Key | Contents |
| --- | --- |
| `expense-tracker.transactions` | The transaction list |
| `expense-tracker.profile` | Name, email, member since, and plan label |
| `expense-tracker.goals` | Financial goals |
| `expense-tracker.theme` | `light` or `dark` |

The first visit, or a missing or broken saved list, starts from the demo rows in `src/data/seedTransactions.ts`. A saved empty list stays empty.

## Project map

```text
src/App.tsx                 screen state and the transaction list
src/components/             Home, Stats, Profile, and the add/edit form
src/data/seedTransactions.ts  demo rows
src/types/transaction.ts    the Transaction shape
src/utils/                  totals, storage, money formatting, export
```

A transaction is an `id`, `title`, `amount`, `type` (`income` or `expense`), `category`, `date`, and an optional `note`.

## Limits

- Another device cannot see this list.
- Clearing the browser’s site data deletes it.
- The profile plan is a label. The app does not bill anyone.
- There is no currency conversion.
