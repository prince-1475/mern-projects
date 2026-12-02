
import { useState } from "react";
import PasswordStrength from "./components/PasswordStrength";

import PasswordDisplay from "./components/PasswordDisplay";
import PasswordOptions from "./components/PasswordOptions";

import generatePassword from "./utils/passwordGenerator";

function App() {

    const [password, setPassword] = useState("MyPassword123");

    const [length, setLength] = useState(12);

    const [includeUppercase, setIncludeUppercase] = useState(true);

    const [includeLowercase, setIncludeLowercase] = useState(true);

    const [includeNumbers, setIncludeNumbers] = useState(true);

    const [includeSymbols, setIncludeSymbols] = useState(false);


    // Generate password
    const handleGeneratePassword = () => {

        const newPassword = generatePassword({
            length,
            includeUppercase,
            includeLowercase,
            includeNumbers,
            includeSymbols
        });

        if (newPassword === "") {
            alert("Please select at least one option!");
            return;
        }

        setPassword(newPassword);
    };


    // Copy password

    const copyPassword = async () => {

        try {

            await navigator.clipboard.writeText(password);

            alert("Password copied successfully!");

        } catch (error) {

            console.error("Copy failed:", error);

            alert("Unable to copy password!");

        }

    };



    return (
        <div className="app">

            <h1>Password Generator</h1>

            <PasswordDisplay
                password={password}
                onCopy={copyPassword}
            />

            <PasswordDisplay
                password={password}
                onCopy={copyPassword}
            />

            <PasswordStrength password={password} />

            <PasswordOptions
                length={length}
                setLength={setLength}

                includeUppercase={includeUppercase}
                setIncludeUppercase={setIncludeUppercase}

                includeLowercase={includeLowercase}
                setIncludeLowercase={setIncludeLowercase}

                includeNumbers={includeNumbers}
                setIncludeNumbers={setIncludeNumbers}

                includeSymbols={includeSymbols}
                setIncludeSymbols={setIncludeSymbols}
            />

            <button onClick={handleGeneratePassword}>
                Generate Password
            </button>

        </div>
    );
}

export default App;
