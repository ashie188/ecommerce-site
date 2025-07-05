import React,{useState,useEffect} from "react";
import Header from "./Header";
import CartBody from "./CartBody";
import Footer from "./Footer";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";

function Cart(props){
    const {id}=useParams();
    const user=props.user;
    const[Cartdata,setCartdata]=useState([]);
    const navigate=useNavigate();
    useEffect(()=>{
        async function fetching(){
            console.log("inside useeffect of cart.jsx fetching data");
            const result=await axios.post("https://ecommerce-backend-om18.onrender.com/get/cart",user);
            console.log(result.data);
            result.data.map(async(item)=>{
                const result= await axios.get(`https://ecommerce-backend-om18.onrender.com/products/${item}`);
                if (typeof result.data === "string"){
                    navigate("/login");
                }else{
                setCartdata(prev => [...prev, result.data]);
                }
            });
            
        }
        fetching();
    },[])
    console.log("printing cart data",Cartdata);

    if(!Cartdata){
        return <Loading/>;
    }

    return(
    <div className="max-w-screen-xl mx-auto px-4">
        <Header user={props.user}/>
        {Cartdata.map((item,index)=>{
            return(
                <CartBody key={index} id={item.id} thumbnail={item.thumbnail} title={item.title} description={item.description} discountPercentage={item.discountPercentage} price={item.price}/>
            );
        })}
        
        <div className="cartdowndiv">
            <p></p>
            <p style={{color:"green"}}>Your cart is eligible for delivery,proceed to payment</p>

            <button className="checkoutbutton">Proceed to Pay</button>
            <p style={{color:"blue"}}>Currently we doesn't provide Billings,Will start soon!!</p>
        </div>
        <Footer/>
    </div>
    );
}

export default Cart;

//<h6>Total items(including quantity)={Cartdata.length}</h6>
//<h4>Total:totalprice</h4>