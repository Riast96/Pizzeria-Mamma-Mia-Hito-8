import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import LoginPage from "./views/LoginPage";
import RegisterPage from "./views/RegisterPage";
import Navbar from "./components/Navbar";
import Home from "./views/Home";
import NotFound from "./views/NotFound";
import Cart from "./views/Cart";
import Profile from "./views/Profile";
import Pizza from "./views/Pizza";
import "./App.css";
import { UserContext } from "./context/UserContext";
import { useContext } from "react";

function App() {
  const { token } = useContext(UserContext);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={!token ? <RegisterPage /> : <Home />} />
        <Route path="/login" element={!token ? <LoginPage /> : <Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pizza/:id" element={<Pizza />} />
        <Route path="/profile" element={token ? <Profile /> : <LoginPage />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
