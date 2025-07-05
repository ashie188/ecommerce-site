import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

function Header(props) {
  const user=props.user;

  //console.log("the customer info is",user);
  const navigate=useNavigate();
  function handleloginbutton(){
    navigate("/login");
  }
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
    <header className="bg-dark text-white p-3 mb-4 border-bottom myheader">
      <div className="container myinnerheader" style={{display:"flex"}}>
        <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
          <h3 className="headername" style={{color:"black"}}>🏢 E-commerse</h3>
          <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
            <li onClick={handelhomeclick}><a href="#" className="nav-link px-2 text-black">Home</a></li>
            <li onClick={handelaboutclick}><a href="#" className="nav-link px-2 text-black">About</a></li>
            <li onClick={handelcartclick}><a href="#" className="nav-link px-2 text-black">Cart</a></li>
            <li onClick={handelproductclick}><a href="#" className="nav-link px-2 text-black">Product</a></li>
          </ul>
        </div>

        {(user.length>0)?
            <div>
              <p>👤 {user[0].firstname} {user[0].lastname}</p>
            </div> :(
            <div>
          <button className="myheaderbutton" onClick={handleloginbutton}>Login</button>
          </div>
          )}

      </div>
    </header>
  );
}

export default Header;
