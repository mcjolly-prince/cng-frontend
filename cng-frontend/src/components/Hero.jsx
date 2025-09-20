import React from 'react'
import heroImage from '../assets/heroImageF.jpeg';

const Hero = () => {
  return (
    <div className='flex items-center justify-center relative mt-20'>
        <img src={heroImage}
        alt="Hero"
        className="rounded-2xl relative w-[125vh]"/>

        <div className="absolute ml-100 bottom-10 left-10 bg-opacity-50 bg-white rounded-2xl p-7">
          <h2 className='text-2xl font-medium text-[#460505]'>
            Driving Sustainability and Innovation
          </h2>
          <p className='ml-6 text-1xl'>
            Empowering industries, businesses, and individuals with clean and <br />reliable 
            CNG solutions that lower energy costs, reduce harmful <br/> emissions, and promote 
            safer operations shaping a sustainable <br /> future for generations to come.
          </p>
          <button className='bg-[#460505] text-white cursor-pointer p-1 rounded-xl w-40 ml-6 mt-5 hover:bg-[#641c1b] transition-colors'>Read More</button>
        </div> 
    </div>
  )
}

export default Hero;
