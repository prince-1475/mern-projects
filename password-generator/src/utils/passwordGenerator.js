
function generatePassword({
  length,
  includeUppercase,
  includeLowercase,
  includeNumbers,
  includeSymbols
}) {

  // Character collections
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const lowercase = "abcdefghijklmnopqrstuvwxyz";

  const numbers = "0123456789";

  const symbols = "!@#$%^&*()_+-=[]{}";

  // Store selected characters
  let characters = "";

  if (includeUppercase) {
    characters += uppercase;
  }

  if (includeLowercase) {
    characters += lowercase;
  }

  if (includeNumbers) {
    characters += numbers;
  }

  if (includeSymbols) {
    characters += symbols;
  }

  // Check if at least one option is selected
  if (characters.length === 0) {
    return "";
  }

  // Generate password
  let password = "";

  for (let i = 0; i < length; i++) {

    const randomIndex = Math.floor(
      Math.random() * characters.length
    );

    password += characters[randomIndex];

  }

  return password;
}

export default generatePassword;
