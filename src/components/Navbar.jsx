import React from 'react'

const Navbar = () => {
  return (
    <nav>
      <div className='flex items-center justify-between  p-2'>
        <h1 className='text-3xl cursor-pointer px-1'>Animore</h1>
        <ul className='flex justify-between space-x-6 text-sm font-bold bg-gray-100 py-4 px-4 rounded-full'>
          <li className='cursor-pointer hover:bg-blue-400 rounded-2xl py-1 px-1'>Benefits</li>
          <li className='cursor-pointer hover:bg-blue-400 rounded-2xl py-1 px-1'>Specification</li>
          <li className='cursor-pointer hover:bg-blue-400 rounded-2xl py-1 px-1'>How-to</li>
          <li className='cursor-pointer hover:bg-blue-400 rounded-2xl py-1 px-1'>Contact-Us</li>
        </ul>

        <div className='flex items-center justify-center bg-purple-500 text-white py-2 px-4 rounded-full cursor-pointer'>Learn More
          <div className='ml-2'>
            <lord-icon
              src="https://cdn.lordicon.com/hmqxevgf.json"
              trigger="hover"
              state="hover-slide">
            </lord-icon></div>
        </div>

      </div>
      
    </nav>
  )
}

export default Navbar