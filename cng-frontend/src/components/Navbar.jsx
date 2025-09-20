import React from 'react'

const Navbar = () => {
  return (
    <div className="bg-white shadow-md">
      <div className="text-black flex justify-between items-center h-24 max-w-[1240px] mx-auto px-3 font-poppins text-">
          <h2 className="w-full text-2xl font-medium">Credron</h2>
          <ul className="flex">
              <li className="relative p-4 font-medium cursor-pointer inline-block
                  after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-[#460505] 
                  after:left-0 after:bottom-2 after:transition-all after:duration-300 
                  hover:after:w-full">Home</li>
              <li className="relative p-4 font-medium cursor-pointer
                  after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-[#460505] 
                  after:left-0 after:bottom-2 after:transition-all after:duration-300 
                  hover:after:w-full">History</li>
              <li className="relative p-4 font-medium cursor-pointer
                  after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-[#460505] 
                  after:left-0 after:bottom-2 after:transition-all after:duration-300 
                  hover:after:w-full">Project2030</li>
          </ul>
          <div className="flex space-x-4">
              <button className="bg-[#460505] text-[#ffff] w-[120px] cursor-pointer rounded-3xl my-12 p-1 hover:bg-[#641c1b] transition-colors ml-4">Sign Up</button>
              <button className="bg-[#460505] text-[#ffff] w-[120px] cursor-pointer rounded-3xl my-12 p-1 hover:bg-[#641c1b] transition-colors ml-4">Log In</button>
          </div>
          
      </div>
    </div>
  )
}

export default Navbar;

