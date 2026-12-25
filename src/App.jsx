import { useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Sales from "./pages/Sales.jsx";
import Customers from "./pages/Customers.jsx";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <aside className="sidebar">
        <h2 className="brand">BizPortal</h2>
        <p className="side-label">MENU</p>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/sales">Sales</NavLink>
          <NavLink to="/customers">Customers</NavLink>
        </nav>
        <p className="sidebar-note">Student mini project</p>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <p className="welcome">BUSINESS ANALYTICS</p>
            <h1>Administration Portal</h1>
          </div>
          <button className="theme-button" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/customers" element={<Customers />} />
        </Routes>
      </main>
    </div>
  );
}
