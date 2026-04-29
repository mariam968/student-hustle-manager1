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

  const handleNav = (page) => {
    setActivePage(page);
    setMenuOpen(false); // close menu after click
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
        {/* MENU BUTTON (ONLY FOR MOBILE FEEL) */}
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        {renderPage()}
      </div>
    </div>
  );
}

export default App;