"use client";
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useMain } from '@/app/context/MainContextProvider'
import { log } from 'console';

function HomeMain() {
    

  const {courses} = useMain();


    return (
        <div className='bg-white rounded-1xl py-4 px-10 min-h-screen space-y-5'>
            {courses.map((course) => (
               <Link
  key={course.id}
  href={`/academy/phases/${course.id}`}
  className="flex items-center gap-6 border border-gray-300 rounded-3xl hover:bg-gray-100 cursor-pointer p-10"
>
  {/* Image Wrapper to center the logo */}
  <div className="w-28 h-28 flex items-center justify-center">
    <Image
      src={course.logo}
      alt={course.title}
      width={110}
      height={110}
      className="mix-blend-multiply object-contain rounded-full"
    />
  </div>

  {/* Text section */}
  <div className="flex flex-col gap-2">
    <h1 className="font-bold text-xl text-gray-800">{course.title}</h1>
    <p className="text-gray-500 text-xs">{course.class}</p>

    <div className="flex gap-2 mt-3">
      <button className="text-white text-xs bg-[#2daf05] rounded-3xl py-1.5 px-3">
        {course.status}
      </button>

      <button className="text-blue-500 text-xs bg-gray-200 rounded-3xl py-1.5 px-3">
        {course.duration}
      </button>
    </div>
  </div>
</Link>

            ))}

        </div>
    );
}

export default HomeMain;