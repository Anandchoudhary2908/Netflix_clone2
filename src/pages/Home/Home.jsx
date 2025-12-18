import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import herobanner from '../../assets/herobanner.jpg'
import herotitle from '../../assets/herotitle.jpg'
import playicon from '../../assets/playicon.png'
import moreinfo from '../../assets/moreinfo.png'
import Titlecards from '../../components/Titlecards/Titlecards'

const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className='hero'>
        <img src={herobanner} alt="" className='herobanner' />
        <div className='herocaption'>
          <img src={herotitle} alt="" className='caption-img' />
          <p>Avengers:Doomsday is set to be released on December 18, 2026.</p>
          <div className="hero-buttons">
            <button><img className='btn' src={playicon} alt="" />Play</button>
            <button><img className='btn dark' src={moreinfo} alt="" />More Info</button>
          </div>
          {/* <Titlecards/> */}
        </div>
      </div>
      <div className="morecards">
        <Titlecards title={"Trending Now"} />
        <Titlecards />
      </div>
    </div>
  )
}

export default Home