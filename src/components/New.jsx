import React from 'react'
import { useState } from 'react';



const New = () => {
 
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <>
       <div
      className=" bg-[url(C:\Users\T470S\OneDrive\Desktop\React\Landing-Page\Page\src\assets\images.jpeg)] h-120 flex flex-col justify-center items-center "
    >
      <div
      className='text-green-600 bg-white rounded-2xl p-2 flex text-4xl text-center font-bold justify-items-start w-80 mt-10 h-30'
      >
        Office Furniture Made Easy
        </div>
        <div
        className='bg-white rounded-2xl p-2 text-l mt-5 w-80 h-10 text-center'
        > 
        Exceptional desks, chairs, tables and more</div>
        <div
        className='bg-white rounded-2xl p-2 text-l mt-5 w-80 h-10 text-center'
        >
           Get furnished in 5-15 business days</div>
        <div
        className='bg-white rounded-2xl p-2 text-l mt-5 text-center w-80 h-10'     
        > 
          Free shipping and installation</div>

          <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='bg-amber-700 p-1 w-37 mt-2  rounded-2xl cursor-pointer text-white font-bold hover:bg-amber-600 hover:text-amber-200 hover:translate-y-1 hover:translate-x-1'
          >
            {menuOpen ? "Close Menu" : "Open Menu"}
           <br/> Build My Office
          </button>
        

    </div>
    </>
  )


}


export default New
