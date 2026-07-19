import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from './components/Home'
import About from './components/About'
import NoteState from "./components/context/NoteState";
const App = () => {
  return (
    <>
    <NoteState>
      <Navbar />
      <div className="container">
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route />
      </Routes>
      </div>   
      </NoteState>
    </>
  );
};

export default App;
