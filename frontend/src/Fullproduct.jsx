import React from "react";
import Header from "./Header";
import Rating from "./Rating";
import Product from "./Product";
import Footer from "./Footer";

const API_URL = import.meta.env.VITE_API_URL || "/api";

import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Fullproduct(props) {
  const { id } = useParams();
  const cleanid = id.toString().replace(/^:/, "");

  const [selecteddata, setselecteddata] = useState({});
  const [categoryproducts, setcategoryproducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetching() {
      try {
        console.log("Fetching product ID:", cleanid);

        const result = await axios.get(
          `${API_URL}/products/${cleanid}`
        );

        setselecteddata(result.data);

        console.log("Product fetched:", result.data);
        console.log("Fetching similar products...");

        const result2 = await axios.get(
          `${API_URL}/products/category/${encodeURIComponent(
            result.data.category
          )}`
        );

        console.log("Similar products:", result2.data);

        setcategoryproducts(result2.data);

      } catch (error) {
        console.error(
          "Error fetching product details:",
          error.response?.status,
          error.response?.data || error.message
        );
      }
    }

    if (cleanid) {
      fetching();
    }

  }, [cleanid]);

  if (!selecteddata || !selecteddata.images) {
    return <p>Loading...</p>; // loading screen
  }

  async function handlecartclick(id) {
    console.log("inside fullproduct on clicking add to cart id is", id);

    const user = props.user;

    if (user && user.length > 0) {
      await axios.post(`${API_URL}/post/cart`, [user, id]);
      navigate("/cart");
    } else {
      navigate("/login");
    }
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4">
      <Header user={props.user} />
      <div className=" .container fullproduct">
        <div className="fullproductimg">
          <img
            src={selecteddata.images[0]}
            alt="product image"
            width="400px"
            height="500px"
          />
          <button onClick={handlecartclick} className="button">
            Add to CART
          </button>
        </div>

        <div className="fullproductdescription">
          <h5>{selecteddata.brand}</h5>
          <h4>{selecteddata.title}</h4>
          <h4>Discount:{selecteddata.discountPercentage}%</h4>
          <h5>PRICE:{selecteddata.price}</h5>
          <button
            onClick={() => {
              return handlecartclick(selecteddata.id);
            }}
            className="button"
          >
            Add to CART
          </button>
          <br />
          <button className="ratingbutton">{selecteddata.rating}⭐</button>

          <div className="productdescription">
            <h1>Product Description</h1>
            <h5>{selecteddata.description}</h5>
          </div>

          <div className="productdescription">
            <br />
            <h5>Warrenty:{selecteddata.warrantyInformation}</h5>
            <h5>Shipping:</h5>
            <h6>{selecteddata.shippingInformation}</h6>
          </div>

          <h1>Rating & Reviews</h1>
          {(selecteddata.reviews || []).map((item, index) => {
            return (
              <Rating
                key={index}
                Rating={item.rating}
                Comment={item.comment}
                Name={item.reviewerName}
                Date={item.date}
              />
            );
          })}
        </div>
      </div>
      <h1 className="fullproductheader">CHECK OUT THE SIMILAR PRODUCTS</h1>
      <div className="wrapping">
        {categoryproducts.map((item, index) => {
          return (
            <Product
              key={index}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              description={item.description}
              price={item.price}
              rating={item.rating}
            />
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default Fullproduct;
