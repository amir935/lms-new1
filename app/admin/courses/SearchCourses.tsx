import React from 'react'

function SearchCourses() {
  return (
    // 
    <>
      <div className='flex  flex-col  md:items-start items-center md:gap-0 gap-4 p-6 mx-2'>


       <div className='bg-white p-5 w-full hidden md:flex justify-between mb-3 '>
          <div className='flex items-center gap-3'>
            <h1 className='font-bold'>
            Courses
          </h1>

          <p className='text-xs text-blue-500'>Admin user can edit, update, delete courses from here.</p>
          
          </div>
          <button className='text-blue-500 border cursor-pointer rounded-lg px-3 py-2 '>Create New Course +</button>
        </div>



        <div className='flex flex-col lg:flex-row w-full gap-5 mt-8'>
          
                <input
            type="text"
            placeholder='Search Courses...'
            className='  px-4 py-3 text-gray-600 bg-white border border-gray-300  
            rounded-xl outline-none focus:ring-2  focus:border-transparent focus:ring-[#ecb262]
            w-full
            
            '
          />
        



        



        <button
          className='  
          bg-[#ff9500] hover:bg-[#f39228] rounded-3xl md:rounded-xl 
          text-white font-medium 
          transition-colors duration-200
          md:w-40 w-full
          py-3
          
          '
        >
          Search
        </button>
        </div>


        <div className='bg-white h-10 flex items-center w-full mt-12 p-7 font-bold xl:hidden lg:hidden rounded-2xl'>
          Courses
        </div>
      </div>


    </>
  )
}

export default SearchCourses