import React from "react";
import axios from "axios";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login(props){
    const[logindata,setlogindata]=useState({
        fname:"",
        lname:"",
        email:"",
        password:""
    });
    const [IsRegistered, setIsRegistered] = useState(false);
    const [userinfo,setuserinfo]=useState({
        email:"",
        password:""
    });

    const[wrongdata,setwrongdata]=useState("");
    const navigate=useNavigate();

    function handleonchange(event){
        const {value,name}=event.target;
        console.log(value,name);
        setlogindata((prevValue)=>{
            return({
                 ...prevValue,
                 [name]: value
            });

        })
    }
   
    async function handleloginsubmit(event){
        event.preventDefault();
        try{
        console.log("calling post route");
        console.log(logindata);
        const result=await axios.post("https://ecommerce-backend-om18.onrender.com/post/register",logindata);
        console.log("result is",result.data);
        }catch(error){
            console.log("error thrown is",error);
        }
        setIsRegistered(true);
        setlogindata({
            fname:"",
            lname:"",
            email:"",
            password:""
        });
    }
    function handleregisteredonchange(event){
        const {value,name}=event.target;
        setuserinfo((prevValue)=>{
            return({
                ...prevValue,
                [name]:value
            });
        })
    }
    async function handleregisteredonclicked(event){
        event.preventDefault();
        const result=await axios.post("https://ecommerce-backend-om18.onrender.com/post/login",userinfo);
        console.log("the result data is",result.data);
        if(result.data.length>0){
            props.setUser(result.data);
            navigate("/");
        }
        else{
           setwrongdata("Invalid Username or Password,Try Again");
        }
    }

    function loginclicked(event){
        event.preventDefault();
        console.log("inside loginclicked");
        setIsRegistered(true);
        console.log("isregistered is now true");
    }
    
    if(!IsRegistered){
    return(
    <div className="loginouterdiv max-w-screen-xl mx-auto px-4">
    <div className="signup-container">
      <form className="signup-form">
        <h2 className="form-title">Create Your Account</h2>

        <label htmlFor="firstName">First Name</label>
        <input type="text" id="fname" name="fname" placeholder="John" className="form-input" onChange={handleonchange}/>

        <label htmlFor="lastName">Last Name</label>
        <input type="text" id="lname" name="lname" placeholder="Doe" className="form-input" onChange={handleonchange}/>

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="john@example.com" className="form-input" onChange={handleonchange}/>

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" placeholder="••••••••" className="form-input" onChange={handleonchange}/>
        <button onClick={handleloginsubmit} className="submit-btn">Submit</button>
        <p style={{textAlign:"center"}}>Already have an account</p>
        <button className="submit-btn" onClick={loginclicked}>Login</button>

      </form>
    </div>
    </div>
    );
}else if(IsRegistered){
    return(
    <div className="loginouterdiv max-w-screen-xl mx-auto px-4">
      <div className="signup-container">
        <form className="signup-form">

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="john@example.com" className="form-input" onChange={handleregisteredonchange}/>

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" placeholder="••••••••" className="form-input" onChange={handleregisteredonchange}/>
        <button onClick={handleregisteredonclicked} className="submit-btn">Submit</button>
        <p style={{color:"red"}}>{wrongdata}</p>

        </form>
      </div>
    </div>
    );
}
}
//type="submit"
//style={{backgroundColor:"#0056b3"}}
export default Login;
