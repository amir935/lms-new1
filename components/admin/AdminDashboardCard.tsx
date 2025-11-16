import React from 'react'
import { MenuItemChild } from "./AdminDashboard";
import Link from 'next/link';

interface cardProps {
    title: string;
   
    items: MenuItemChild[];
}

function AdminDashboardCard({title,  items} : cardProps) {
  return (
    <div className='bg-white rounded-lg shadow p-5 border border-gray-200 sm:w-full'>
        <div className='mb-4 sm:mb-4'>
            
            <h3 className='text-base sm:text-lg font-semibold text-gray-800'>{title}</h3>
        </div>

        <ul className='space-y-2'>
            {
            
            items.map((item,index)=>(

                <li key={index} className='flex items-center text-sm sm:text-base text-gray-700 hover:text-[#e28743] cursor-pointer transition-colors duration-200 p-1 -mx-1' >
                  <Link href= {item.path} className='w-full px-2'>
                     {item.title}
                  
                  </Link>
                </li>

            ))}

        </ul>




    </div>
  )
}

export default AdminDashboardCard