import React,{useState} from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Fullproduct from "./Fullproduct";
import Cart from "./Cart";
import Login from "./Login";
import About from "./About";

function App() {
  const[user,setUser]=useState([]);
  console.log("i,m currently sending user info sent back from the backend intially it was null",user);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home user={user}/>} />
        <Route path="/products/:id" element={<Fullproduct user={user}/>} />
        <Route path="/cart" element={<Cart user={user}/>}/>
        <Route path="/login" element={<Login setUser={setUser}/>}/>
        <Route path="/about" element={<About user={user}/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
