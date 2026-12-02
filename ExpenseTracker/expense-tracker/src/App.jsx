
import { useEffect, useMemo, useState } from "react";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const STORAGE_KEY = "expense-tracker-transactions";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedMonth, setSelectedMonth] = useState("all");

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(transaction) {
    setTransactions((previous) => [
      transaction,
      ...previous,
    ]);
  }

  function deleteTransaction(id) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id)
    );
  }

  const months = useMemo(() => {
    return [
      ...new Set(
        transactions.map((transaction) =>
          transaction.date.slice(0, 7)
        )
      ),
    ].sort().reverse();
  }, [transactions]);

  const filteredTransactions = transactions.filter(
    (transaction) =>
      selectedMonth === "all" ||
      transaction.date.startsWith(selectedMonth)
  );

  const income = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenses = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = income - expenses;

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Expense Tracker</h1>
          <p>Understand your money. Build better habits.</p>
        </div>
      </header>

      <SummaryCards
        income={income}
        expenses={expenses}
        balance={balance}
      />

      <div className="content-grid">
        <TransactionForm onAddTransaction={addTransaction} />

        <section className="history-section">
          <div className="filter-row">
            <h2>Transaction History</h2>

            <select
              aria-label="Filter by month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="all">All months</option>
              {months.map((month) => (
                <option key={month} value={month}>
                  {new Date(
                    `${month}-01T12:00:00`
                  ).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </option>
              ))}
            </select>
          </div>

          <TransactionList
            transactions={filteredTransactions}
            onDelete={deleteTransaction}
          />
        </section>
      </div>
    </main>
  );
}

