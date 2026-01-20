import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ArticlePage from "./pages/ArticlePage.jsx";
import SoulsRant from "./pages/SoulsRant.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ArticlePage />} />
        <Route path="/souls-rant" element={<SoulsRant />} />
      </Routes>
    </Router>
  );
}
