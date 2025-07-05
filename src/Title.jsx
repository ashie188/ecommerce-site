
import React from "react";

function Title() {
  return (
    <div>
      <div className="title">
        <h1 style={{fontSize:"100px"}}>Great Indian sale</h1>
        <h3>Buy everything at a discounted price</h3>
        <div className="titleimg">
          <div ><img className="titleinnerimg" src="./titleimg1.png" alt="image" width="320px" height="280px"/><p>🫧 Clean. Classy. Convenient</p></div>
          <div><img className="titleinnerimg" src="./titleimg2.png" alt="image" width="320px" height="280px"/><p>🛒 Deals You Can’t Resist!</p></div>
        </div>
      </div>
    </div>
  );
}
export default Title;
//