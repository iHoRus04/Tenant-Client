import { BrowserRouter, Routes, Route } from "react-router-dom";
import Houses from "./pages/Houses";
import HouseRooms from "./pages/HouseRooms";
import RoomDetail from "./pages/RoomDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Houses />} />
        <Route path="/houses/:id" element={<HouseRooms />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
      </Routes>
    </BrowserRouter>
  );
}