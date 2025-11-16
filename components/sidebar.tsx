"use client"
import React, { useEffect, useReducer, useState } from 'react'


import { SideMenuItem } from "@/data/sideBarMenu";
import mainReducer from "@/app/reducer/mainReducer";
import { usePathname } from "next/navigation";

interface MenuItem {
  title: string;
  path?: string;
  children?: MenuItem[];
}
 const initialState = {
        openSubMenu: null,
        currentPath: ""
    };


function Sidebar() {
    // const [openSubMenu, setOpenSubMenu] = useState(null);
    // const [currentPath, setCurrentPath] = useState('')

   const [state, dispatch] = useReducer(mainReducer, initialState)
const pathname = usePathname();
    const toggleSubMenu = (title:string) => {
        //setOpenSubMenu(openSubMenu === title ? null : title)

        dispatch({type:"TOGGLE_SUBMENU", payload: title})
    }

    useEffect(()=>{
        // const handleLocationChange = () => {
        //     setCurrentPath(window.location.pathname)
        // }

        const handleLocationChange = () => {

           
            dispatch({type:"SET_PATH", payload:  pathname})

 
        }

        handleLocationChange();


        window.addEventListener('popstate', handleLocationChange)
        return ()=> window.removeEventListener('popstate', handleLocationChange)
    }, [pathname])


 const isItemActive = (item: MenuItem, currentPath: string):boolean => {
    if (!item) return false;
    if (item.path && item.path === currentPath) return true;
    if (item.children && item.children.length > 0) {
      return item.children.some((child) =>
        isItemActive(child, currentPath)
      );
    }
    return false;
  };

    return (
        <div className=' w-100 h-screen '>
           <nav className='p-8'>

            <ul className='spae-y-1'>
                {SideMenuItem.filter(Boolean).map((item)=>{

                    const isActive = isItemActive(item!,state.currentPath);
                   
                 return (<li key= {item!.title}>
                     {
                        item?.children ? (
                           <>
                            <button
                            onClick={()=>toggleSubMenu(item.title)}
                            className={`flex justify-between items-center w-full p-3 text-left rounded hover:bg-[#e28743] hover:text-amber-50 cursor-pointer ${isActive ? "" : ""} ` }>
                               <span>{item.title}</span> 
                            </button>
                          

                          <ul className={`overflow-hidden transition-all duration-100 ${
                            state.openSubMenu === item.title ?  'max-h-400 opacity-100' : 'max-h-0 opacity-0'
                          }`}>
                            {
                              item.children.map((subItem)=>(
                                 <li key={subItem.path}>

                                    <a href={subItem.path} className='
                                    block pl-10 pr-4 py-2  hover:bg-[#e28743] hover:text-white rounded transition
                                    
                                    '>
                                        {subItem.title}
                                    </a>

                            </li>
                              ))
                            }
                            
                            
                          </ul>
                           
                           </>




                        ):""
                     }
                </li>)
})}
              
            </ul>

           </nav>
        </div>
    )
}

export default Sidebar