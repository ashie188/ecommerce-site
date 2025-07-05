import React, { useState, useEffect } from "react";
import Header from "./Header";
import Title from "./Title";
import Footer from "./Footer";
import Product from "./Product";
import axios from "axios";

import Fullproduct from "./Fullproduct";

function Home(props) {
  const [dataproducts, setdataproducts] = useState([]);

  useEffect(() => {
    async function initialcall() {
      try {
        const response = await axios.get("https://ecommerce-backend-om18.onrender.com/");
        console.log("data sent is: ");
        console.log(response.data.products);
        setdataproducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    initialcall();
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto px-4">
      <Header user={props.user}/>
      <Title />
      <p className="titlebottompara">Click the Product for better description</p>
      <div className="wrapping">
        {dataproducts.map((item, index) => {
          return (
            <Product
              key={index}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              description={item.description}
              price={item.price}
              rating={item.rating}
              user={props.user}
            />
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default Home;
