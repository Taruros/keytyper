import { useState, useEffect, useCallback } from "react";

function App() {
  const [letter, setLetter] = useState("");
  const [color, setColor] = useState("");

  const generateLetter = useCallback(() => {
    const letters = "qwertyuiopasdfghjklzxcvbnm";
    const randomIndex = Math.floor(Math.random() * letters.length);
    setLetter(letters.toUpperCase()[randomIndex]);
  }, []);

  useEffect(() => {
    generateLetter();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (e.key.toUpperCase() === letter) {
        setColor("green");
        setTimeout(() => {
          setColor("");
        }, 50);
        generateLetter();
      } else {
        setColor("red");
        setTimeout(() => {
          setColor("");
        }, 50);
      }
    };
    document.documentElement.addEventListener("keydown", handleClick);
    return () =>
      document.documentElement.removeEventListener("keydown", handleClick);
  }, [letter, generateLetter]);

  return (
    <main>
      <p style={{ color: color }}>{letter}</p>
    </main>
  );
}

export default App;
