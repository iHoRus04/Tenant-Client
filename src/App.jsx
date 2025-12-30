import { BrowserRouter, Routes, Route } from "react-router-dom";
import Houses from "./pages/Houses";
import HouseRooms from "./pages/HouseRooms";
import RoomDetail from "./pages/RoomDetail";
import LandingPage from "./pages/LandingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/houses" element={<Houses />} />
        <Route path="/houses/:id" element={<HouseRooms />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
      </Routes>
    </BrowserRouter>
  );
}