import { useLocation, useNavigate } from "react-router-dom";

function Result() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const { a, b, op } = state;

    let result = 0;
    if (op === "add") result = a + b;
    if (op === "sub") result = a - b;
    if (op === "mul") result = a * b;

    return (
        <div style={{ padding: "40px" }}>
            <h2>Result Page</h2>
            <h3 data-testid="result">Result: {result}</h3>

            <button data-testid="back" onClick={() => navigate("/")}>
                Back
            </button>
        </div>
    );
}

export default Result;
