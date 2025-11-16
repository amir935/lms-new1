"use client"
import Link from 'next/link'
import React from 'react'

import { useParams } from "next/navigation";
import { log } from 'console';

import { courses } from "@/data/courses";


interface phase {
  title?: string;
  batch?: string;
  class?: string;
}

function PhaseHeader({title, batch, class:classValue}:phase) {

  



const {id} = useParams();

const course = courses.find((c)=> c.id ===id)

console.log(id);


  return (
    <div className='flex flex-col gap-3 mb-2 ml-2 '>
        <header className='bg-white h-10 flex items-center py-8 px-4 rounded gap-4 mb-3'>
          <Link href={"/"} className='text-gray-500 text-sm'>Home</Link>

          <Link href={"/"} className='text-gray-500 text-sm'>{title}</Link>
          
          <h1 className='font-bold text-sm'></h1>
           
           <h1 className='font-bold text-sm '>{batch}</h1>
        </header>
  

       <div className='flex gap-5 ml-6'>
         <h1 className='font-semibold'>{classValue}</h1>
         <p className='text-sm text-blue-400 hidden md:block'>
          Chart Your Course to Success
         </p>

       </div>



       <div className='mt-12 ml-12'>

         <h1 className='text-lg font-bold'>{course?.title}</h1>

         <p className='text-gray-500 mt-2 max-w-xl'>
          
          `Welcome to the class of {course?.batch}  dashboard. On this page, you will find all the class related materials. 
           We will be using this page to guide you all to follow up with the course.`
          </p>

       </div>
       
      
    </div>
  )
}

export default PhaseHeader