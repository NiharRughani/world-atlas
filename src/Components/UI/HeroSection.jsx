import React from 'react'
import { FaArrowRight } from "react-icons/fa";
const HeroSection = () => {
  return (
    <main className='hero-section main'>
    <div className='container grid grid-two-cols'>
      <div className='hero-content'>
      <h1>Explore the world, One Country at a time.</h1> 
      <p className='paragraph'>
        Discover the history, culture, and beauty of every nation , sort,search and filter through countries to find the details you want.
      </p>
      <button className='btn btn-darken btn-inline bg-white-box'>
        Start Exploring <FaArrowRight />

      </button>
      </div>
      <div className='hero-image'>
      <img src="/images/world.png" alt="world is beauty" className='banner-image' />
      </div>
    </div>
    </main>
  )
}

export default HeroSection
