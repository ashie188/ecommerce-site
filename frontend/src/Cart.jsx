
import React, { useState, useEffect } from "react";
import Header from "./Header";
import CartBody from "./CartBody";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function Cart(props) {
  const user = props.user;

  const [Cartdata, setCartdata] = useState([]);
  const [loading, setloading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {

    async function fetching() {
      try {
        console.log("inside useeffect of cart.jsx fetching data");

        if (!user || user.length === 0) {
          navigate("/login");
          return;
        }

        // Fetch cart product IDs from backend
        const result = await axios.post(
          `${API_URL}/get/cart`,
          user
        );

        console.log("Cart product IDs:", result.data);

        // Fetch all product details
        const products = await Promise.all(
          result.data.map(async (item) => {

            const response = await axios.get(
              `${API_URL}/products/${item}`
            );

            return response.data;
          })
        );

        console.log("Complete cart data:", products);

        setCartdata(products);

      } catch (error) {
        console.log("Error fetching cart:", error);

        if (error.response?.status === 401 ||
          error.response?.status === 403) {
          navigate("/login");
        }

      } finally {
        setloading(false);
      }
    }

    fetching();

  }, [user, navigate]);

  console.log("printing cart data", Cartdata);

  if (loading) {
    return <p>Loading Cart...</p>;
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4">

      <Header user={props.user} />

      {Cartdata.length > 0 ? (
        Cartdata.map((item, index) => {
          return (
            <CartBody
              key={item.id || index}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              description={item.description}
              discountPercentage={item.discountPercentage}
              price={item.price}
            />
          );
        })
      ) : (
        <p>Your cart is currently empty.</p>
      )}

      <div className="cartdowndiv">
        <p></p>

        <p style={{ color: "green" }}>
          Your cart is eligible for delivery, proceed to payment
        </p>

        <button className="checkoutbutton">
          Proceed to Pay
        </button>

        <p style={{ color: "blue" }}>
          Currently we don't provide Billings, Will start soon!!
        </p>
      </div>

      <Footer />

    </div>
  );
}

export default Cart;
