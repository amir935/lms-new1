import React from 'react'


import Link from "next/link";
import AdminDashboardCard from './AdminDashboardCard';

interface AdminDashboardCardProps {
  title: string;
  items: { title: string; path: string }[];
}

export interface MenuItemChild {
  title: string;
  path: string;
}

export interface MenuItem {
  title: string;
  children: MenuItemChild[];
}



import { menuItem } from "@/data/menuItem";
function AdminDashboard() {
  return (
    <div className='mt-10 flex flex-col overflow-x-hidden '>
        <h1 className='pl-5 text-xl'>Quick Links</h1>
        <p className='text-[#6272cb] p-8 text-sm sm:text-base sm:text-left'>Quick Access to Essential Tools and Resources!</p>

        <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-8 mt-4 w-full '>
            {
                menuItem.map((item,index)=>(
                   
                        <AdminDashboardCard key={index} title = {item.title} items={item.children}/>
                   
                ))
            }
        </div>
    </div>
  )
}

export default AdminDashboard