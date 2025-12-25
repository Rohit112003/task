import { useState } from "react";

const CheckDropDown = () => {
    const [temp, setTemp] = useState(25);
    const [unit, setUnit] = useState("C"); 

    const convertTemp = (value, toUnit) => {
        let num = Number(value);
        switch (toUnit) {
            case "C":
                return num;
            case "F":
                return ((num * 9) / 5 + 32).toFixed(2);
            case "K":
                return (num + 273.15).toFixed(3);
            default:
                return num;
        }
    };

    const handleChangeUnit = (e) => {
        setUnit(e.target.value); 
    };

    const handleTempInput = (e) => {
        setTemp(e.target.value); 
    };

    return (
        <div>
            <h3>Temperature Converter</h3>
            <input
                type="number"
                value={temp}
                onChange={handleTempInput}
                placeholder="Enter temperature"
            />
            <select value={unit} onChange={handleChangeUnit}>
                <option value="C">Celsius</option>
                <option value="F">Fahrenheit</option>
                <option value="K">Kelvin</option>
            </select>
            <p>
                Converted: {convertTemp(temp, unit)} °{unit}
            </p>
        </div>
    );
};

export default CheckDropDown;
