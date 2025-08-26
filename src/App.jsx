import { Routes, Route } from "react-router-dom";
import Builder from "./pages/Builder";
import History from "./pages/History";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Builder />} />
      <Route path="/history" element={<History />} />
    </Routes>
  );
}
