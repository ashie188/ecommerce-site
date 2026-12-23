import React, { useState, useEffect } from "react";
import Header from "./Header";
import Title from "./Title";
import Footer from "./Footer";
import Product from "./Product";
import axios from "axios";
import Fullproduct from "./Fullproduct";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function Home(props) {
  const [dataproducts, setdataproducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initialcall() {
      try {
        const response = await axios.get(`${API_URL}/`);
        setdataproducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    initialcall();
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto px-4">
      <Header user={props.user} />
      <Title />
      <p className="titlebottompara">
        Click the Product for better description
      </p>
      {loading ? (
        <div className="product-loader-container">
          <div className="product-loader"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="wrapping">
          {dataproducts.map((item) => (
            <Product
              key={item.id}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              description={item.description}
              price={item.price}
              rating={item.rating}
              user={props.user}
            />
          ))}
        </div>
      )}
      <Footer />
    </div>
  );
}

export default Home;
