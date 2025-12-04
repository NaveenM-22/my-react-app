import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ParentComponent from "./Components/ParentComponent";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <Header />
      <Router>
        <Routes>
          <Route path="/praveen" element={<ParentComponent />} />
        </Routes>
      </Router>
      <Footer />
    </>
  );
}

export default App;
