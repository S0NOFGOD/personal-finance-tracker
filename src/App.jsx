import { useEffect, useState } from 'react'
import './App.css'

function App() {
const [expenses, setExpenses] = useState(() => {
try {
return JSON.parse(
localStorage.getItem('finance-tracker-expenses') || '[]'
)
} catch {
return []
}
})

const [description, setDescription] = useState('')
const [amount, setAmount] = useState('')
const [category, setCategory] = useState('Food')
const [search, setSearch] = useState('')
const [filterCategory, setFilterCategory] = useState('All')

useEffect(() => {
localStorage.setItem(
'finance-tracker-expenses',
JSON.stringify(expenses)
)
}, [expenses])

const total = expenses.reduce(
(sum, expense) => sum + Number(expense.amount || 0),
0
)

const filteredExpenses = expenses.filter((expense) => {
const term = search.trim().toLowerCase()
const expenseCategory = expense.category || 'Other'

const matchesSearch =
expense.description.toLowerCase().includes(term) ||
expenseCategory.toLowerCase().includes(term)

const matchesCategory =
filterCategory === 'All' ||
expenseCategory === filterCategory

return matchesSearch && matchesCategory

})

function addExpense(event) {
event.preventDefault()

const value = Number(amount)

if (
!description.trim() ||
!Number.isFinite(value) ||
value <= 0
) {
return
}

setExpenses((current) => [
...current,
{
id: crypto.randomUUID(),
description: description.trim(),
amount: value,
category,
},
])

setDescription('')
setAmount('')
setCategory('Food')

}

function deleteExpense(id) {
setExpenses((current) =>
current.filter((expense) => expense.id !== id)
)
}

const formatCurrency = (value) =>
  `₦${value.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

return (

<main className="app">
<header className="page-header">
<p className="eyebrow">PERSONAL FINANCE</p>
<h1>My Expense Tracker</h1>
<p className="subtitle">
Understand your spending, one expense at a time.
</p>
</header>  <section className="summary">
    <div>
      <p>Total expenses</p>
      <h2>{formatCurrency(total)}</h2>
      <span>
        {expenses.length}{' '}
        {expenses.length === 1 ? 'transaction' : 'transactions'}
      </span>
    </div>
  </section>  <div className="dashboard-grid">
    <section className="panel expense-form-panel">
      <h2>Add an expense</h2>
      <p className="panel-description">
        Record a new transaction.
      </p>  <form onSubmit={addExpense}>
    <label htmlFor="description">Description</label>
    <input
      id="description"
      value={description}
      onChange={(event) =>
        setDescription(event.target.value)
      }
      placeholder="e.g. Transport"
      required
    />

    <label htmlFor="category">Category</label>
    <select
      id="category"
      value={category}
      onChange={(event) =>
        setCategory(event.target.value)
      }
    >
      <option>Food</option>
      <option>Transport</option>
      <option>Education</option>
      <option>Bills</option>
      <option>Shopping</option>
      <option>Other</option>
    </select>

    <label htmlFor="amount">Amount (₦)</label>
    <input
      id="amount"
      type="number"
      min="0.01"
      step="0.01"
      value={amount}
      onChange={(event) =>
        setAmount(event.target.value)
      }
      placeholder="e.g. 1500"
      required
    />

    <button type="submit">Add expense</button>
  </form>
</section>

<section className="panel recent-expenses-panel">
  <h2>Recent expenses</h2>
  <p className="panel-description">
    Review and manage your transactions.
  </p>

  <div className="expense-filters">
    <input
      type="search"
      aria-label="Search expenses"
      placeholder="Search expenses..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />

    <select
      aria-label="Filter by category"
      value={filterCategory}
      onChange={(event) =>
        setFilterCategory(event.target.value)
      }
    >
      <option value="All">All categories</option>
      <option value="Food">Food</option>
      <option value="Transport">Transport</option>
      <option value="Education">Education</option>
      <option value="Bills">Bills</option>
      <option value="Shopping">Shopping</option>
      <option value="Other">Other</option>
    </select>
  </div>

  {filteredExpenses.length === 0 ? (
    <p className="empty">
      {expenses.length === 0
        ? 'No expenses yet. Add your first one.'
        : 'No matching expenses. Try another search or category.'}
    </p>
  ) : (
    <ul className="expense-list">
      {[...filteredExpenses].reverse().map((expense) => (
        <li key={expense.id}>
          <div className="expense-details">
            <strong>{expense.description}</strong>
            <small>{expense.category || 'Other'}</small>
            <span>{formatCurrency(Number(expense.amount))}</span>
          </div>

          <button
            className="delete-button"
            type="button"
            onClick={() => deleteExpense(expense.id)}
            aria-label={`Delete ${expense.description}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )}
</section>

  </div>
</main>)
}

export default App