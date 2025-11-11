import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Globo from "./pages/Globo.jsx"
import Data from "./pages/Data.jsx"
import About from "./pages/About.jsx"

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/globo" element={<Globo />} />
      <Route path="/data" element={<Data />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </BrowserRouter>
)
