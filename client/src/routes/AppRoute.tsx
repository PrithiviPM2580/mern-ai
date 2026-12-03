import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "@/page/Chat";

const AppRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoute;
