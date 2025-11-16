import { groups } from "@/data/group";
import Image from "next/image";
import Link from "next/link";

import { useParams } from "next/navigation";
import React from "react";

function GroupSchedule() {
  const { id } = useParams();

  const CourseGroups = groups.groups.find((c) => c.courseId === id);

  const FullSchedule = groups.fullSchedule;

  if (!CourseGroups) return <p>Group Not Found</p>;

  const group = CourseGroups.list;

  return (
    <div className="mt-4 ml-3">
      <h1 className="text-2xl font-bold ">Choose Study Group</h1>

      <div className="bg-white rounded-1xl py-4  h-90 space-y-5 mt-8 md:flex flex-col">
        {group.map((group) => (
          <div
            key={group.id}
            className="bg-white border border-gray-300 rounded-2xl p-7 
             flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            {/* LEFT SIDE (Icon + Text) */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-7">
              {/* ICON */}
              <Image
                src={group.icon}
                alt={group.name}
                width={40}
                height={70}
                className="object-contain opacity-80"
              />

              {/* TEXT + STATUS */}
              <div className="flex flex-col gap-2 text-center md:text-left items-center md:items-start">
                <h2 className="text-xl font-semibold">{group.name}</h2>

                <p className="text-gray-600 font-medium">{group.days}</p>
                <p className="text-gray-600 text-sm">{group.time_est}</p>
                <p className="text-gray-600 text-sm">{group.time_ethiopia}</p>

                {/* ✅ STATUS under the times */}
                <span className="inline-block bg-green-600 text-white px-5 py-1 rounded-full text-sm mt-2">
                  {group.status}
                </span>
              </div>
            </div>

            {/* ✅ RIGHT SIDE — BUTTON (aligned with status) */}
            <button className="border border-blue-400 text-blue-600 px-6 py-2 rounded-xl hover:bg-blue-50 self-center md:self-end cursor-pointer">
              {group.action}
            </button>
          </div>
        ))}


        <div
            
            className="bg-white border border-gray-300 rounded-2xl p-7 
             flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            {/* LEFT SIDE (Icon + Text) */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-7">
              {/* ICON */}
              <Image
              src={FullSchedule.icon}
              alt="grouplogo"
              width={80}
              height={120}
              priority // optional: if this is above the fold
              className="mix-blend-multiply bg-transparent rounded-full pl-4"
            />

              {/* TEXT + STATUS */}
              <div className="flex flex-col gap-2 text-center md:text-left items-center md:items-start">
                <h1 className="text-xl font-semibold">{FullSchedule.title}</h1>

            <p className="text-gray-500 ">{FullSchedule.subtitle}</p>
              </div>
            </div>

            
           
          </div>
          

        </div>
     
</div>
     
    
  );
}

export default GroupSchedule;
