import React from 'react'
import SearchCourses from './SearchCourses'
import Link from 'next/link'
import CourseMain from './courseMain'

function coursesDashboard() {
  return (
    <div className='flex flex-col gap-3 mb-2 bg-gray-50 '>
      <header className='bg-white h-10 flex items-center py-8 px-4 rounded gap-4 mt-4 mx-9'>
          <Link href={"/"} className='text-gray-500 text-sm'>Dashboard</Link>
          <h1 className='font-bold text-sm'>Courses</h1>
           
        </header>
      <SearchCourses/>
      <CourseMain/>
    </div>
  )
}

export default coursesDashboard