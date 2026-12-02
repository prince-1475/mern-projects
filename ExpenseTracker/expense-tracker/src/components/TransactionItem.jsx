import { formatCurrency } from "../utils/formatCurrency";

export default function TransactionItem({
  transaction,
  onDelete,
}) {
  const isIncome = transaction.type === "income";

  return (
    <div className="transaction-item">
      <div className="transaction-details">
        <h3>{transaction.title}</h3>
        <p>
          {transaction.category} · {transaction.date}
        </p>
      </div>

      <strong className={isIncome ? "income" : "expense"}>
        {isIncome ? "+" : "-"}
        {formatCurrency(transaction.amount)}
      </strong>

      <button
        className="delete-button"
        onClick={() => onDelete(transaction.id)}
        aria-label={`Delete ${transaction.title}`}
      >
        Delete
      </button>
    </div>
  );
}

   