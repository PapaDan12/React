import React from 'react'

const Footer = () => {
  return (
    <>
     <div
        className="bg-gray-800 text-white p-4 flex justify-around items-center flex-row gap-9"
     > 
        <p 
        className='text-amber-500 font-bold font-mono text-xl'
        > Fortune</p>
        <p
        className='text-purple-500 font-sans font-extrabold text-xs'
        > Axios</p>
        <p
        className='text-blue-500 font-serif font-semibold text-sm'
        > Furniture Today</p>
        <p
        className='text-green-500 font-mono font-light text-lg'
        > Forbes</p>
        <p
        className='text-red-500 font-sans font-medium text-base'
        > Product Hunt</p>
        <p
        className='text-yellow-500 font-serif font-bold text-lg'
        > Alley Watch</p>
     </div> 
    </>
  )
}

export default Footer
