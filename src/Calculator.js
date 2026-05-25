import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Calculator() {
    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const navigate = useNavigate();

    const calculate = (op) => {
        navigate("/result", {
            state: { a: Number(a), b: Number(b), op }
        });
    };

    return (
        <div style={{ padding: "40px" }}>
            <h2>React Calculator</h2>

            <input
                data-testid="num1"
                type="number"
                value={a}
                onChange={e => setA(e.target.value)}
            />

            <input
                data-testid="num2"
                type="number"
                value={b}
                onChange={e => setB(e.target.value)}
            />

            <br /><br />

            <button data-testid="add" onClick={() => calculate("add")}>Add</button>
            <button data-testid="sub" onClick={() => calculate("sub")}>Subtract</button>
            <button data-testid="mul" onClick={() => calculate("mul")}>Multiply</button>
        </div>
    );
}

export default Calculator;
