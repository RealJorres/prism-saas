import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function RoleLayout({ menu, children }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Sidebar menu={menu} />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8 bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/30 min-h-[calc(100vh-72px)]">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-100/30 border border-white/50 p-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}