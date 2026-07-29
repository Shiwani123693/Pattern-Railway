import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TrackBuilder from "./pages/TrackBuilder";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/track-builder" element={<TrackBuilder />} />
    </Routes>
  );
}

export default App;