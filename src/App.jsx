import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ArticlePage from "./pages/ArticlePage.jsx";
import SoulsRant from "./pages/SoulsRant.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ArticlePage />} />
        <Route path="/souls-rant" element={<SoulsRant />} />
      </Routes>
    </Router>
  );
}
