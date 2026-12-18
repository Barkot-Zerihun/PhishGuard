import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Recommendations from "./pages/Recommendations";
import "./styles.css";

function App() {
  const [page, setPage] = useState("dashboard");
  return <Layout active={page} onNavigate={setPage}>{page === "dashboard" ? <Dashboard onNavigate={setPage} /> : page === "history" ? <History /> : <Recommendations />}</Layout>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
