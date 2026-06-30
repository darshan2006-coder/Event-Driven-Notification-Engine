import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Preferences from "./pages/Preferences";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/preferences" element={<Preferences />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default App;