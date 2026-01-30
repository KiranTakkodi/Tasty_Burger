import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home/Home";
import Home2 from "./pages/Home/Home2";
import Home4 from "./pages/Home/Home4";
import Home7 from "./pages/Home/Home7";
import Home8 from "./pages/Home/Home8";
import Cart from "./pages/Home/Cart";

import Header from "./components/layouts/Header";
import Footer from "./pages/Home/Footer";
import DeliveryBanner from "./pages/Home/DeliveryBanner";

import Login from "./pages/Home/Login";
import SignUp from "./pages/SignUp";
import LoginForm from "./LoginAndSignupForms/LoginForm";
import SignUpForm from "./LoginAndSignupForms/SignUpForm";
import UserProfile from "./pages/UserProfile";
import EditProfile from "./pages/EditProfile";

function App() {
  const [isAuthenticated, setAuntentication] = useState(
    localStorage.getItem("isAuthenticated")==="true"
  );

  return (
    <BrowserRouter>
      <Layout>

        <Routes>


          <Route path="/" element={<Home />} />

          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" /> : <Login />
          } />

          <Route path="/login/form" element={
            isAuthenticated ? <Navigate to="/" /> : <LoginForm setAuntentication={setAuntentication} />
          } />

          <Route path="/signup" element={
            isAuthenticated ? <Navigate to="/" /> : <SignUp />
          } />

          <Route path="/signup/form" element={
            isAuthenticated ? <Navigate to="/" /> : <SignUpForm setAuntentication={setAuntentication} />
          } />

          {/* 🔒 Protected Pages */}
          <Route path="/menu" element={
            isAuthenticated ? <Home4 /> : <Navigate to="/login" />
          } />

          <Route path="/cart" element={
            isAuthenticated ? <Cart  /> : <Navigate to="/login" />
          } />

          <Route path="/UserProfile/:name" element={
            isAuthenticated ? <UserProfile setAuntentication={setAuntentication} /> : <Navigate to="/login" />
          } />

          <Route path="/EditProfile" element={
             <EditProfile />
          } />



          <Route path="/about" element={<Home2 />} />
          <Route path="/shop" element={<Home7 />} />
          <Route path="/blog" element={<Home8 />} />

        </Routes>

      </Layout>
    </BrowserRouter>
  );
}

/* 🧠 Hide Header/Footer only on Login & Signup */
function Layout({ children }) {
  const location = useLocation();
  const hide = location.pathname.includes("login") || location.pathname.includes("signup");

  return (
    <>
      {!hide && <Header   />}
      {children}
      {!hide && <DeliveryBanner />}
      {!hide && <Footer />}
    </>
  );
}

export default App;
