import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from './components/Home';
import About from "./Components/About";
import Contact from "./Components/Contact";
import DashBoard from "./Components/DashBoard";
import Nav from "./Components/Nav";
import Params from "./Components/Params";
const App=()=>{
  return(
    <div>
    <BrowserRouter>
     <Nav/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/dashboard" element={<DashBoard/>}/>
       <Route path="/student/:id" element={<Params/>}/>
     </Routes>
     </BrowserRouter>
    </div>
  )
}
export default App;