import React,{useState} from "react";

const LEFT = "left";
const RIGHT = "right";

function CartBody(props) {
    const[count,setcount]=useState(1);

    function handelcount(myclick){
        const click=myclick;
        if(click==="left"){
            setcount(count-1);
        }else if(click==="right"){
            setcount(count+1);
        }
    }
  return (
    <div className="cartdiv">
      <div className="cartimgdiv">
        <img src={props.thumbnail} alt="image" width="260px" height="240px" />
      </div>
      <div className="cartdivinfo">
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <p>discount:{props.discountPercentage}%</p>
        <h5>price:{props.price}$</h5>
        <button className="quantity">
          <p onClick={() => handelcount(LEFT)}>-</p>
          <p>{count}</p>
          <p onClick={() => handelcount(RIGHT)}>+</p>
        </button>
      </div>
    </div>
  );
}

export default CartBody;
