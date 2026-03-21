// import React from "react";
// import { Bookmark } from "lucide-react";

export const Cardimg = (props) => {
  return (
    <div>
      <div className="card1">
        <div>
          <div className="topM">
            <img src={props.photo} alt=""/>
            <h5>{props.salary}</h5>
          </div>
          <div className="center">
            <h2>{props.name}</h2>
            <h3>{props.profession}</h3>
            <div className="tag">
              <span className="badge green">{props.current}</span>
              <div className="skill">
                <span className="badge">{props.s1}</span>
              <span className="badge">{props.s2}</span>
              <span className="badge">{props.s3}</span>
              <span className="badge blue">{props.s4}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.summary}</h3>
          </div>
        </div>
        <div className="btn">
          <button>View Profile</button>
        </div>
      </div>
    </div>
  );
};
