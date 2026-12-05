import React from "react";
import { useNavigate } from "react-router-dom";

const year = new Date().getFullYear();

function Footer() {

  const navigate=useNavigate();
  function handelhomeclick(){
    navigate("/")
  }
  function handelaboutclick(){
    navigate("/about");
  }
  function handelcartclick(){
    navigate("/cart");
  }
  function handelproductclick(){
    navigate("/products/:1");
  }
  return (
    <footer className="myfooter">
      <div className="innerdiv">
        <p onClick={handelhomeclick}><a>Home</a></p>
        <p onClick={handelaboutclick}><a>About</a></p>
        <p onClick={handelcartclick}><a>Cart</a></p>
        <p onClick={handelproductclick}><a>Product</a></p>

      </div>
      <p style={{textAlign:"center"}}>© {year} E-Commerse, Inc</p>
      <h3 className="footername" style={{color:"black"}}>🏢 E-commerse</h3>
    </footer>
  );
}

export default Footer;
