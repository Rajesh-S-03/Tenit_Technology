import React from "react";
import { Routes, Route,useLocation, } from "react-router-dom";
import  { useEffect } from "react";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Homepage/Home";
import Contact from "./Pages/Contact/Contact";
import Footer from "./Components/Footer";
import A1 from "./Pages/About/A1";
import L_Sp1 from "./Pages/Licence&securityproduct/L_Sp1";
import C_S1 from "./Pages/Cloud&cybsersecurityservices/C_S1";
import N_I1 from "./Pages/Network_infrastructure/N_I1";

function App() {

  const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

  return (
    <>
    <ScrollToTop/>
      {/* Common Navbar for all pages */}
      <Navbar />

      {/* Page Navigation */}
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<A1/>} />
        <Route path="/software-security" element={<L_Sp1/>} />
        <Route path="/network-infrastructure" element={<N_I1/>} />
        <Route path="/cloud-cybersecurity" element={<C_S1/>} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
      <Footer/>
    </>
  );
}

export default App;