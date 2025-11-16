import Image from "next/image";
import Link from "next/link";
import React from "react";

function CourseMain() {
  const courses = [
    {
      id: "200eeffab6ff9568",
      title: "MuleSoft Development",
      Description:
        "Aims to prepare participants for creating and integrating APIs and applications within the MuleSoft platform.",
      payment: "free",
      status: "Online",
      duration: "3 months",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnHVo1GZMJu2T3ethPn1eYZ2htv1x69Its6klYhMBYZEzm9ycN8ed6SeF5R84RwZrn9Zg&usqp=CAU",
    },
    {
      id: "a1b2c3d4e5f67890",
      title: "AWS",
      Description: "Crafted to train participant how to manage cloud infrastructure using Amazon Web Services (AWS).",
      payment: "free",
      status: "Online",
      duration: "4 months",
      logo: "https://logo.clearbit.com/salesforce.com",
    },
  ];
  return (
   <div className="mx-9">
     <div className="bg-gray-50 rounded-xl py-4  h-90 space-y-9  w-220">
      {courses.map((course) => (
        <div
          key={course.id}
  
          className="flex items-center gap-4 border border-gray-200 rounded-3xl hover:bg-gray-100 cursor-pointer px-10"
        >
          <Image
            src={course.logo}
            alt="MuleSoft logo"
            width={120}
            height={120}
            priority // optional: if this is above the fold
            className="mix-blend-multiply bg-transparent hidden md:flex"
          />
          <div className="flex flex-col gap-2 mt-4 ">
            <h1 className="font-bold text-xl text-gray-800">{course.title}</h1>
            <p className="text-gray-500 text-xs">{course.Description}</p>

            <div className="flex">
                <div className="flex flex-col md:flex-row items-center  gap-3 mt-4 mb-5">
                    <div className="flex md:gap-70">
                        <div className="flex gap-2 ">
                        <button className="text-white text-xs bg-[#2daf05f7] rounded-3xl  px-4 ">
                        {course.payment}
                        </button>
                        <button className="text-blue-300 text-xs bg-gray-200 rounded-3xl  px-4 ">
                        {course.duration}
                        </button>
                        <button className=" text-xs bg-[#aed2faf7] rounded-3xl py-0  px-4 ">
                        {course.status}
                        </button>

                    </div>


                    <div className="flex gap-9 text-xs">
                        <button className="cursor-pointer ">Edit</button>
                        <button className="cursor-pointer">Delete</button>
                        <button className="text-white bg-green-600 px-5 py-1  rounded text-sm cursor-pointer">
                        Draft
                        </button>
                    </div>
                    </div>
              
            </div>
            </div>
          </div>
        </div>
      ))}
    </div>
   </div>
  );
}

export default CourseMain;
