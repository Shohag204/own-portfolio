import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../admin/components/Sidebar/Sidebar";
import Header from "../admin/components/Header/Header";
import { X } from "lucide-react";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "auto";
  }, [isSidebarOpen]);

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 flex">
      {/* --- MOBILE SIDEBAR OVERLAY --- */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden ${
          isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* --- SIDEBAR --- */}
      {/* Changed width to w-72 to match Sidebar.jsx exactly */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] w-72 bg-white dark:bg-zinc-950 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />

        {/* Mobile Close Button - repositioned for better UX */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="absolute top-4 right-4 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-md lg:hidden"
        >
          <X size={20} className="text-zinc-600 dark:text-zinc-300" />
        </button>
      </aside>

      {/* --- MAIN CONTENT SECTION --- */}
      {/* Changed pl-64 to pl-72 to match the sidebar width */}
      <div className="flex flex-col flex-1 w-full lg:pl-72 transition-all duration-300">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
