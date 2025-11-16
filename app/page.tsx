"use client";
import Header from "../components/Header";

import Sidebar from "../components/sidebar";
import HomeDashboard from "@/components/Home/HomeDashboard";

function page() {
  return (
    <div className="flex min-h-screen max-w-600">
      {/* Sidebar with responsive display */}
      <aside className="md:flex hidden   w-64 bg-white border  border-gray-200 z-40">
        <Sidebar />
      </aside>

      <main className="flex-1">
      
          <div className="p-4 md:p-6 bg-gray-50 h-screen ">
            <HomeDashboard />
          </div>
      
      </main>
    </div>
  );
}

export default page;
