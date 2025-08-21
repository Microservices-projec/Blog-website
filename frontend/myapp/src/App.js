import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import SingleBlog from "./pages/SingleBlog";
import AddBlog from "./pages/AddBlog";
import "./css/Navbar.css";


function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/blogs">Blogs</Link> | 
        <Link to="/add">Add Blog</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<SingleBlog />} />
        <Route path="/add" element={<AddBlog />} />
      </Routes>
    </Router>
  );
}

export default App;
