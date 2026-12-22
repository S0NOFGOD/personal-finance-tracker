/* 1. IMPORTS */
import { useEffect, useState } from 'react'
import './App.css'

/* 2. MAIN COMPONENT */
function App() {

  /* 3. STATE: STORE AND MANAGE DATA */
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

  /* 4. SAVE EXPENSES AUTOMATICALLY */
  useEffect(() => {
    localStorage.setItem(
      'finance-tracker-expenses',
      JSON.stringify(expenses)
    )
  }, [expenses])

  /* 5. CALCULATE TOTAL EXPENSES */
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )

  /* 6. ADD A NEW EXPENSE */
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

  /* 7. DELETE AN EXPENSE */
  function deleteExpense(id) {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    )
  }

  /* 8. DISPLAY THE USER INTERFACE */
  return (
    <main className="app">

      <header>
        <p className="eyebrow">PERSONAL FINANCE</p>
        <h1>My Expense Tracker</h1>
        <p className="subtitle">
          Understand your spending, one expense at a time.
        </p>
      </header>

      {/* EXPENSE SUMMARY */}
      <section className="summary">
        <p>Total expenses</p>

        <h2>
          ₦{total.toLocaleString('en-NG', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h2>

        <span>{expenses.length} transaction(s)</span>
      </section>

      {/* EXPENSE INPUT FORM */}
      <section className="panel">
        <h2>Add an expense</h2>

        <form onSubmit={addExpense}>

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

      {/* EXPENSE TRANSACTION LIST */}
      <section className="panel">
        <h2>Recent expenses</h2>

        {expenses.length === 0 ? (
          <p className="empty">
            No expenses yet. Add your first one above.
          </p>
        ) : (
          <ul className="expense-list">
            {expenses.map((expense) => (
              <li key={expense.id}>
                <div>
                  <strong>{expense.description}</strong>

                  <small>
                    {expense.category || 'Other'}
                  </small>

                  <span>
                    ₦{expense.amount.toLocaleString('en-NG', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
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

    </main>
  )
}

/* 9. EXPORT COMPONENT */
export default App