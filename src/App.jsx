import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Admin from "./pages/Admin";

function App() {
  const [count, setCount] = useState(0);

  return ( <div className="app">
    <header>
      <h1>Coffee-R-Us ☕</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/admin">Admin Portal</Link>
      </nav>
    </header>

    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </main>

    <footer>
      <p>©️ 2026 Coffee-R-Us</p>
    </footer>
  </div>
  );
}

export default App;