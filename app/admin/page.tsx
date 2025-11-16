"use client";

import AdminDashboard from '../../components/admin/AdminDashboard'
import Sidebar from '../../components/sidebar'

function page() {
  return (
     <div className="flex min-h-screen ">
   
 {/* Sidebar with responsive display */}
      <aside
        className="md:flex hidden   w-64 bg-white border  border-gray-200 z-40"

      >
        <Sidebar />
      </aside>
      <main className="flex-1">
       
        <div className="p-4 md:p-6 ">
          <AdminDashboard />
        </div>
      </main>
    </div>
  )
}

export default page