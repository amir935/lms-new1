"use client";
import { courses } from '@/data/courses'
import React, { useContext } from 'react'
import { createContext } from 'react'



type  MainContextType = {
    courses: typeof courses
}


const MainContext = createContext<MainContextType | null>(null);


function MainContextProvider({ children }: { children: React.ReactNode }) {

    const sharedData =  {
        courses
    }
  return (
    <MainContext.Provider value = {sharedData}>
        {children}
    </MainContext.Provider>
  )
}


export default MainContextProvider


export function useMain(){
    const context = useContext(MainContext);

    if(!context) throw new Error("useMain must be used inside MainProvider")

        return context;
}