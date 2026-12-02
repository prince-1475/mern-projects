import { useState } from "react";

export default function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      alert("Enter a title and an amount greater than zero.");
      return;
    }

    onAddTransaction({
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    });

    setTitle("");
    setAmount("");
  }

  const categories =
    type === "income"
      ? ["Salary", "Freelance", "Investment", "Other"]
      : ["Food", "Travel", "Shopping", "Bills", "Health", "Other"];

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <label>Title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Grocery shopping"
        required
      />

      <label>Amount (₹)</label>
      <input
        type="number"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="e.g. 500"
        required
      />

      <label>Transaction type</label>
      <select
        value={type}
        onChange={(e) => {
          const newType = e.target.value;
          setType(newType);
          setCategory(newType === "income" ? "Salary" : "Food");
        }}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <label>Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">Add Transaction</button>
    </form>
  );
}