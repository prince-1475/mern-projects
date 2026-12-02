
import { useState } from "react";
import Button from "./Button";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [expression, setExpression] = useState("");
  const [error, setError] = useState("");

  function handleNumber(value) {
    setError("");

    if (waitingForOperand) {
      setDisplay(value === "." ? "0." : value);
      setWaitingForOperand(false);
      return;
    }

    if (value === ".") {
      if (!display.includes(".")) {
        setDisplay(display + ".");
      }
      return;
    }

    setDisplay(display === "0" ? value : display + value);
  }

  function calculate(first, second, op) {
    switch (op) {
      case "+":
        return first + second;
      case "−":
        return first - second;
      case "×":
        return first * second;
      case "÷":
        if (second === 0) {
          throw new Error("Cannot divide by zero");
        }
        return first / second;
      default:
        return second;
    }
  }

  function formatResult(number) {
    if (!Number.isFinite(number)) {
      throw new Error("Invalid calculation");
    }

    return String(Number(number.toPrecision(12)));
  }

  function handleOperator(nextOperator) {
    setError("");

    const inputValue = Number(display);

    if (operator && !waitingForOperand) {
      try {
        const result = calculate(
          previousValue,
          inputValue,
          operator
        );

        const formatted = formatResult(result);

        setDisplay(formatted);
        setPreviousValue(Number(formatted));
      } catch {
        setError("Cannot divide by zero");
        return;
      }
    } else {
      setPreviousValue(inputValue);
    }

    setOperator(nextOperator);
    setExpression(`${display} ${nextOperator}`);
    setWaitingForOperand(true);
  }

  function handleEquals() {
    if (operator === null || previousValue === null) {
      return;
    }

    try {
      const result = calculate(
        previousValue,
        Number(display),
        operator
      );

      const formatted = formatResult(result);

      setExpression(
        `${previousValue} ${operator} ${display} =`
      );
      setDisplay(formatted);
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
      setError("");
    } catch {
      setError("Cannot divide by zero");
      setDisplay("0");
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  }

  function handleClear() {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setExpression("");
    setError("");
  }

  function handleBackspace() {
    if (waitingForOperand) return;

    setError("");
    setDisplay((current) => {
      const updated = current.slice(0, -1);

      if (updated === "" || updated === "-") {
        return "0";
      }

      return updated;
    });
  }

  function handlePercentage() {
    setDisplay((current) =>
      formatResult(Number(current) / 100)
    );
    setWaitingForOperand(true);
    setError("");
  }

  function handleButtonClick(label) {
    if (error) {
      handleClear();

      if (/^[0-9.]$/.test(label)) {
        handleNumber(label);
      }

      return;
    }

    if (/^[0-9.]$/.test(label)) {
      handleNumber(label);
    } else if (label === "C") {
      handleClear();
    } else if (label === "⌫") {
      handleBackspace();
    } else if (label === "%") {
      handlePercentage();
    } else if (label === "=") {
      handleEquals();
    } else {
      handleOperator(label);
    }
  }

  const buttons = [
    { label: "C", type: "utility" },
    { label: "⌫", type: "utility" },
    { label: "%", type: "utility" },
    { label: "÷", type: "operator" },
    { label: "7" },
    { label: "8" },
    { label: "9" },
    { label: "×", type: "operator" },
    { label: "4" },
    { label: "5" },
    { label: "6" },
    { label: "−", type: "operator" },
    { label: "1" },
    { label: "2" },
    { label: "3" },
    { label: "+", type: "operator" },
    { label: "0", span: 2 },
    { label: "." },
    { label: "=", type: "equals" },
  ];

  return (
    <main className="calculator">
      <header className="calculator-header">
        <div>
          <p className="eyebrow">REACT PROJECT</p>
          <h1>Calculator</h1>
        </div>
        <div className="calculator-icon">÷</div>
      </header>

      <section className="display" aria-live="polite">
        <p className="expression">
          {expression || " "}
        </p>
        <p className="display-value">
          {error || display}
        </p>
      </section>

      <section className="button-grid">
        {buttons.map((button) => (
          <Button
            key={button.label}
            label={button.label}
            type={button.type || "number"}
            span={button.span || 1}
            onClick={handleButtonClick}
          />
        ))}
      </section>

      <p className="calculator-footer">
        Built with React and useState
      </p>
    </main>
  );
}

export default Calculator;
