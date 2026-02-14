import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/common/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import CssSwitch from "@/pages/CssSwitch";
import Hysip from "@/pages/Hysip";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<About />} />
          <Route path="css-switch" element={<CssSwitch />} />
          <Route path="hysip" element={<Hysip />} />
          <Route path="contact-us" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
