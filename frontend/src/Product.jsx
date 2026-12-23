
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function Product(props) {
  const navigate = useNavigate();

  function handleclick() {
    console.log("Inside handle click navigating through to the fullproduct");

    // Removed the unnecessary colon before product ID
    navigate(`/products/${props.id}`);
  }

  async function handleclickcart() {
    try {
      console.log("Inside clicking cart checking user info");

      const user = props.user;

      console.log(user);

      if (user && user.length > 0) {
        const result = await axios.post(
          `${API_URL}/post/cart`,
          [user, props.id]
        );

        console.log(result.data);

        navigate("/cart");
      } else {
        navigate("/login");
      }

    } catch (error) {
      console.log("Error adding product to cart:", error);
    }
  }

  return (
    <div className="productdiv">

      <div onClick={handleclick}>
        <div className="Productinnerdiv">
          <img
            src={props.thumbnail}
            alt="product image"
            style={{ width: "300px", height: "250px" }}
          />
        </div>

        <h5>{props.title}</h5>

        <p>{props.description.slice(0, 100)}</p>
      </div>

      <div className="productbottomdiv">
        <h6>{props.price}$</h6>

        <button
          onClick={handleclickcart}
          className="productbutton"
        >
          ADD TO CART
        </button>
      </div>

    </div>
  );
}

export default Product;
