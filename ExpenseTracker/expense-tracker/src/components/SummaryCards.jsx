import { formatCurrency } from "../utils/formatCurrency";

export default function SummaryCards({
  income,
  expenses,
  balance,
}) {
  const cards = [
    { label: "Total Income", value: income, className: "income" },
    { label: "Total Expenses", value: expenses, className: "expense" },
    { label: "Total Balance", value: balance, className: "balance" },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article className="summary-card" key={card.label}>
          <p>{card.label}</p>
          <h2 className={card.className}>
            {formatCurrency(card.value)}
          </h2>
        </article>
      ))}
    </section>
  );
}