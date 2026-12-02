
function PasswordDisplay({ password, onCopy }) {

  return (
    <div className="password-display">

      <input
        type="text"
        value={password}
        readOnly
        placeholder="Your password will appear here"
      />

      <button onClick={onCopy}>
        Copy
      </button>

    </div>
  );
}

export default PasswordDisplay;
