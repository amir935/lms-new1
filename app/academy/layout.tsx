
import Sidebar from "@/components/sidebar";
import { ReactNode } from "react";
export default function AcademyLayout({ children } : {
  children: ReactNode
} ) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden md:flex w-64 bg-white border border-gray-200 z-40">
        <Sidebar />
      </aside>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
