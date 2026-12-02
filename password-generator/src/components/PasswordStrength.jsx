
function PasswordStrength({ password }) {

  const getStrength = () => {

    if (password.length < 8) {
      return "Weak";
    }

    if (password.length < 12) {
      return "Medium";
    }

    return "Strong";
  };

  const strength = getStrength();

  return (
    <div className="password-strength">

      <p>
        Password Strength: <strong>{strength}</strong>
      </p>

    </div>
  );
}

export default PasswordStrength;
