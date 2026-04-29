import { useState } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import Sales from "./components/Sales";
import Debts from "./components/Debts";
import Stock from "./components/Stock";
import Planner from "./components/Planner";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  // RENDER PAGE
  const renderPage = () => {
    switch (activePage) {
      case "sales":
        return <Sales />;
      case "debts":
        return <Debts />;
      case "stock":
        return <Stock />;
      case "planner":
        return <Planner />;
      default:
        return <Dashboard />;
    }
  };

  // HANDLE NAVIGATION (auto-close menu on mobile)
  const handleNav = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className={`sidebar ${menuOpen ? "open" : ""}`}>
        <h2>💼 Student Hustle Manager</h2>

        <button onClick={() => handleNav("dashboard")}>Dashboard</button>
        <button onClick={() => handleNav("sales")}>Sales</button>
        <button onClick={() => handleNav("debts")}>Debts</button>
        <button onClick={() => handleNav("stock")}>Stock</button>
        <button onClick={() => handleNav("planner")}>Planner</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            marginBottom: "10px",
            padding: "8px",
            cursor: "pointer"
          }}
        >
          ☰ Menu
        </button>

        {renderPage()}
      </div>

    </div>
  );
}

export default App;