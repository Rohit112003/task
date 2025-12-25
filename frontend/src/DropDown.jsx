import { useState } from "react";

const DropDown = () => {
  const [temp, setTemp] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");

  const convertTemp = (value, unit) => {
    if (value === "") {
      setResult("");
      return;
    }

    const num = Number(value);

    if (unit === "C") {
      setResult(((num * 9) / 5 + 32).toFixed(2) + " °F");
    } else {
      setResult((((num - 32) * 5) / 9).toFixed(2) + " °C");
    }
  };

  const handleTempChange = (e) => {
    const value = e.target.value;
    setTemp(value);
    convertTemp(value, unit);
  };

  const handleUnitChange = (e) => {
    const value = e.target.value;
    setUnit(value);
    convertTemp(temp, value);
  };

  return (
    <div className="container">
      <h2>Temperature Converter</h2>

      <input
        type="number"
        placeholder="Enter temperature"
        value={temp}
        onChange={handleTempChange}
      />

      <select value={unit} onChange={handleUnitChange}>
        <option value="C">Celsius → Fahrenheit</option>
        <option value="F">Fahrenheit → Celsius</option>
      </select>

      {result && <p className="result">Result: {result}</p>}

      {/* CSS in same file */}
      <style>{`
        .container {
          max-width: 300px;
          margin: 40px auto;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          font-family: Arial, sans-serif;
          text-align: center;
        }

        input, select {
          width: 100%;
          padding: 8px;
          margin: 10px 0;
          font-size: 16px;
        }

        .result {
          margin-top: 15px;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default DropDown;
