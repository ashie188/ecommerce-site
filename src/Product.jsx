import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Product(props) {
  const navigate = useNavigate();
  function handleclick() {
    console.log("Inside handle click navigating through to the fullproduct");
    navigate(`./products/:${props.id}`);
  }

  async function handleclickcart() {
    console.log("inside clicking cart cheking user info")
    const user=props.user;
    console.log(user);
    if(user.length>0){
      const result=await axios.post("https://ecommerce-backend-om18.onrender.com/post/cart",[user,props.id]);
      console.log(result.data);
      navigate("/cart");
    }else{
      navigate("/login");
    }

    //navigate("/cart");
  }
  return (
    <div className="productdiv">
      <div onClick={handleclick}>
        <div className="Productinnerdiv">
          <img src={props.thumbnail} alt="product image" style={{ width: "300px", height: "250px" }}/>
        </div>
        
        <h5>{props.title}</h5>
        <p>{props.description.slice(0, 100)}</p>
      </div>
      <div className="productbottomdiv">
        <h6>{props.price}$</h6>{" "}
        <button onClick={handleclickcart} className="productbutton">ADD TO CART</button>
      </div>
    </div>
  );
}

export default Product;
