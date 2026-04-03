import React from 'react'
import gojo from '../assets/gojo.jpg'
import dengi from '../assets/dengi.jpg'
const Manager = () => {
  return (
    <>
      <div className='text-8xl flex justify-center items-center py-20 font-bold'>
        Anime Everywhere.
      </div>
      <div>
        <div className='flex justify-center mx-auto w-5/6 h-100'>
          <img src={gojo} alt='gojo' className='h-8/5 object-cover border-10 border-black border-b-0 rounded-3xl' />
        </div>
      </div>
      <div className='space-y-6'>
        <div className='bg-purple-500 w-48/50 h-60  mx-auto rounded-3xl'></div>
        <div className='w-49/50 mx-auto border-t-2 border-gray-300'></div>
      </div>
      <div className="Benefits py-5 ">
        <h2 className='text-sm font-bold font-mono py-5 px-5'>Benefits</h2>
        <h2 className='text-6xl  px-7'>
          We've cracked the code
        </h2>
        <p className='px-5 py-14'>Area provides real insights, without the data overload.</p>
        <div className='flex'>
          <div className='w-11/50 mx-auto border-t-2 border-gray-300'></div>
          <div className='w-11/50 mx-auto border-t-2 border-gray-300'></div>
          <div className='w-11/50 mx-auto border-t-2 border-gray-300'></div>
          <div className='w-11/50 mx-auto border-t-2 border-gray-300'></div>
        </div>
        <div className='flex px-6 py-6 mx-auto'>
          <div>
            <div className="logo">
              <lord-icon
                src="https://cdn.lordicon.com/peyaelew.json"
                trigger="hover"
                stroke="bold">
              </lord-icon>
            </div>
            <div className="head font-semibold">Amplify Insights</div>
            <p className='py-3 text-gray-500'>Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.</p>
          </div>
          <div>
            <div className="logo">
              <lord-icon
                src="https://cdn.lordicon.com/peyaelew.json"
                trigger="hover"
                stroke="bold">
              </lord-icon>
            </div>
            <div className="head font-semibold">Amplify Insights</div>
            <p className='py-3 text-gray-500'>Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.</p>
          </div>
          <div>
            <div className="logo">
              <lord-icon
                src="https://cdn.lordicon.com/peyaelew.json"
                trigger="hover"
                stroke="bold">
              </lord-icon>
            </div>
            <div className="head font-semibold">Amplify Insights</div>
            <p className='py-3 text-gray-500'>Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.</p>
          </div>
          <div>
            <div className="logo">
              <lord-icon
                src="https://cdn.lordicon.com/peyaelew.json"
                trigger="hover"
                stroke="bold">
              </lord-icon>
            </div>
            <div className="head font-semibold">Amplify Insights</div>
            <p className='py-3 text-gray-500'>Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.</p>
          </div>
        </div>
        <img src={dengi} alt="dengi" className='flex h-175 mx-auto w-49/50 justify-center rounded-2xl' />
      </div>

    </>


  )
}

export default Manager