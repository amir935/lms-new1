import Link from 'next/link'
import React from 'react'

function HomeHeader() {
  return (
    <div className='flex flex-col gap-3 mb-2 max-w-415'>
        <header className='bg-white h-10 flex items-center py-8 px-4 rounded gap-4'>
          <Link href={"/"} className='text-gray-500 text-sm'>Home</Link>
          <h1 className='font-bold text-sm'>My Courses</h1>
           
        </header>

        <header className='bg-white h-10  flex items-center py-8 
        border border-gray-300  rounded-xl gap-4 px-8'>
          
          <h1 className='font-bold text-sm '>My Courses</h1>
          <p className='text-xs text-blue-400'>Unlock Your Potential, One Course at a Time.</p>
           
        </header>
    </div>
  )
}

export default HomeHeader