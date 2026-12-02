function Button({ label, onClick, type = "number", span = 1 }) {
    return (
        <button
        type="button"
        className={`calc-button ${type}`}
        style={{ gridColumn: `span ${span}` }}
        onClick={() => onClick(label)}
    >
        {label}


    </button>)
}

export default Button;