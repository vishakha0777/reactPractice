import React from 'react'
import App from '../App'

const Card = (props) => {
  return (
    <div className='parent'>
        <div className="card"> 
          <img
          alt="Unsplash"
          src={props.img}></img>
        <h1>{props.name}, {props.age}</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo,
          quibusdam.
        </p>
        <button>View profile</button>
     
        </div>
    </div>
  )
}

export default Card