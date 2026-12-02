import TransactionItem from "./TransactionItem";

export default function TransactionList({
  transactions,
  onDelete,
}) {
  return (
    <section className="transaction-list">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions yet. Add your first transaction!</p>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDelete={onDelete}
          />
        ))
      )}
    </section>
  );
}