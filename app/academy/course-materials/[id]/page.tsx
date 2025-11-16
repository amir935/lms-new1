"use client";

import { courses } from "@/data/courses";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { FaYoutube } from "react-icons/fa";

function Page() {
  const { id } = useParams(); // 👈 read from /[courseId]
  const searchParams = useSearchParams();
  const phaseId = Number(searchParams.get("bh")); // 👈 read from ?bh=1

  const course = courses.find((c) => c.id === id);
  const currentPhase = course?.phases.find((p) => p.id === phaseId);

  const [openWeek, setOpenWeek] = useState<number | null>(null);
  const [openSession, setOpenSession] = useState<string | null>(null);

  const toggleWeek = (weekId: number) =>
    setOpenWeek(openWeek === weekId ? null : weekId);

  const toggleSession = (sessionId: string) =>
    setOpenSession(openSession === sessionId ? null : sessionId);

  return (
    <div className="flex flex-col gap-3 mb-2 ml-2">
      {/* Breadcrumb */}
      <header className="bg-white flex items-center py-4 px-4 rounded gap-4 mb-3 shadow-sm">
        <Link href="/" className="text-gray-500 text-sm">Home</Link>
        <Link href={`/academy/${course?.id}`} className="text-gray-500 text-sm">
          {course?.title}
        </Link>
        {currentPhase && <h1 className="font-bold text-sm">Phase {currentPhase.id}</h1>}
      </header>

      {/* Title & Description */}
      <div className="m-6 md:m-20">
        <h1 className="text-2xl font-semibold">{currentPhase?.title}</h1>
        <p className="text-gray-500 mt-2 max-w-3xl">
          {currentPhase?.description}
        </p>
      </div>

      {/* Week Accordion */}
      <div className="flex flex-col w-full md:w-[800px] px-2 md:px-20 space-y-3">
        {currentPhase?.weeks.map((week) => (
          <div key={week.weekId} className="border rounded-md overflow-hidden">
            {/* Week Button */}
            <button
              className="px-6 py-4 flex justify-between items-center 
              bg-[#f9d8b4] text-[#7a4e1e] font-semibold text-lg w-full
              hover:bg-[#f7cfa3] transition-all duration-200"
              onClick={() => toggleWeek(week.weekId)}
            >
              <span>Week {week.weekId}: {week.title}</span>
              <span className="text-xl">
                {openWeek === week.weekId ? "▲" : "▼"}
              </span>
            </button>

            {openWeek === week.weekId && (
              <div className="bg-white px-4 py-4 space-y-6 border-t">
                {week.sessions.map((session) => (
                  <div key={session.sessionId} className="pb-4 border-b last:border-b-0">

                    <h3 className="font-semibold text-gray-800 text-[15px] mb-2">
                      {session.title}
                    </h3>

                    <button
                      onClick={() => toggleSession(session.sessionId)}
                      className={`w-full flex justify-between items-center px-4 py-3 
                         border border-gray-300 rounded-md shadow-sm
                         transition 
                        ${openSession === session.sessionId && "bg-[#f2f2f3] !rounded-b-none !border-b-0"}`}
                    >
                      <span className="flex items-center gap-2 font-medium text-gray-700 text-sm ">
                        📺 Class Videos
                      </span>
                      <span className="text-gray-600">
                        {openSession === session.sessionId ? "▲" : "▼"}
                      </span>
                    </button>

                    {openSession === session.sessionId && (
                      <div className="border border-gray-300 border-t-0 rounded-b-md p-4 space-y-4 bg-white">

                        <div>
                          <p className="font-semibold text-sm text-gray-700 mb-1">
                            Live Sessions
                          </p>
                          <p className="flex items-center gap-2 text-sm text-red-600 font-medium">
                            <FaYoutube className="text-red-600 text-xl opacity-60" /> {session.liveRecording?.title || "Not Uploaded Yet"}
                          </p>
                        </div>

                        <div>
                          <p className="font-semibold text-sm text-gray-700 mb-1">
                            Section By Section
                          </p>
                          <div className="space-y-1">
                            {session.videos.map((video) => (
                              <div
                                key={video.id}
                                className="flex justify-between items-center py-1 px-1 
                                cursor-pointer hover:bg-gray-50 rounded"
                              >
                                <div className="flex items-center gap-2 text-gray-700 text-sm">
                                  <FaYoutube className="text-green-600 text-xl opacity-60" /> <span>{video.id} - {video.title}</span>
                                </div>
                                <span className="text-gray-500 text-xs">
                                  {video.duration}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}

export default Page;
