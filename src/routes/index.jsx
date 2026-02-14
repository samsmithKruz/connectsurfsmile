import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/common/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import CssSwitch from "@/pages/CssSwitch";
import Hysip from "@/pages/Hysip";
import Privacy from "@/pages/Privacy";
import CssMobile from "@/pages/CssMobile";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<About />} />
          <Route path="css-switch" element={<CssSwitch />} />
          <Route path="css-mobile" element={<CssMobile />} />
          <Route path="hysip" element={<Hysip />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="privacy-policy" element={<Privacy />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
