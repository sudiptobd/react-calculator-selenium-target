import { BrowserRouter, Routes, Route } from "react-router-dom";
import Calculator from "./Calculator";
import Result from "./Result";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Calculator />} />
                <Route path="/result" element={<Result />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
