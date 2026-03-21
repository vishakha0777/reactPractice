import React from "react";
import { Bookmark } from "lucide-react";

export const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div>
          <div className="top">
            <img src={props.company} alt="" />
            <button>
              Save <Bookmark size={12} />
            </button>
          </div>
          <div className="center">
            <h3>
              {props.name}
              <span>{props.postDate}</span>
            </h3>
            <h2>{props.jobTitle}</h2>
            <div className="tag">
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.lpa}</h3>
            <p>{props.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  );
};
