import React from 'react'

const App = () => {
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];
  
  return (
    <>
    <div
      className=" bg-[url(C:\Users\T470S\OneDrive\Desktop\React\Landing-Page\Page\src\assets\ai-generated-abstract-blurred-background-of-modern-office-with-glass-walls-shows-desks-and-chairs-with-computer-free-photo.jpg)] h-120 flex flex-col justify-center items-center "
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
          className='bg-amber-700 p-1 w-37 mt-2  rounded-2xl cursor-pointer text-white font-bold hover:bg-amber-600 hover:text-amber-200 hover:translate-y-1 hover:translate-x-1'
          >
            Build My Office 
          </button>
 <ul className="list-disc pl-5">
        {fruits.map((fruit) => (
          <li className="text-white hover:text-blue-800">
            {fruit}
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default App
