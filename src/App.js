import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Artworks from "./pages/Artworks";
import ArtworkDetail from "./pages/ArtworkDetail";
import Hobbies from "./pages/Hobbies";

function App() {
    return (
        <Router>
            <div className="App">
                <Navigation />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/artworks" element={<Artworks />} />
                    <Route path="/artworks/:id" element={<ArtworkDetail />} />
                    <Route path="/hobbies" element={<Hobbies />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
