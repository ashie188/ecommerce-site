import React from "react";

function Rating(props){
    return(
        <div className="rating">
            <div className="ratinginnerdiv">
            <h6 className="ratingbutton">{props.Rating}⭐</h6> <h4>{props.Comment}</h4>
            </div>
            <div className="ratinginnerdiv">
            <p>{props.Name}</p>
            <p>{props.Date}</p>
            </div>
            <br/>
        </div>
    );
}

export default Rating;