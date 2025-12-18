import React from 'react'
import './Titlecards.css'
import cards from '../../assets/cards/Cards_data'
const Titlecards = ({title}) => {
  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list">
        {cards.map((cards,index)=>{
          return <div className="card" key={index}>
            <img src={cards.image} alt="" />
            <p>{cards.name}</p>
          </div>
        })}
      </div>
    </div>
  )
}

export default Titlecards