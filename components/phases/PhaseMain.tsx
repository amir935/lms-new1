"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import { courses } from "@/data/courses";
import GroupSchedule from "../GroupSchedule";

function PhaseMain() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);
  

  if (!course) return <p>Course Not Found</p>;
  const phases = course.phases;

  return (
    <main className="w-full min-h-screen">
      {/* ✅ FIXED: centered, full-width, responsive container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {phases.map((phase) => (
          <Link
            key={phase.id}
            href={`/academy/course-materials/${course.id}?bh=${phase.id}`}
            className="flex items-start justify-between
                       border border-gray-200 rounded-xl bg-white p-6
                       hover:bg-gray-50 transition"
          >
            {/* LEFT SIDE */}
            <div className="flex items-start gap-4 w-full">                                     
              <Image
                src={phase.icon}
                alt={phase.title}
                width={90}
                height={90}
                className="object-contain shrink-0"
              />

              <div className="flex flex-col gap-2 w-full">
                <h1 className="font-semibold text-lg text-gray-900 hover:text-orange-400">
                  {phase.title}
                </h1>

                {/* DESCRIPTION */}
                <div className="max-w-3xl">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT ARROW */}
            <span className="hidden md:block text-gray-400 text-2xl ">›</span>
          </Link>
        ))}

        <GroupSchedule />
      </div>
    </main>
  );
}

export default PhaseMain;
