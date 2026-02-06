import React, { useState, useEffect } from "react";
import {
  Search,
  Bell,
  Mail,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  Moon,
  Sun,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = ({ onOpenSidebar }) => {
  // Initialize state based on the current class on <html>
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial state on mount
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <header className="h-16 pl-8 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 w-full sticky top-0 z-40">
      <div className="h-full px-4 flex items-center justify-between">
        {/* Left: Mobile Toggle & Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onOpenSidebar}
            className="lg:hidden p-2 -ml-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
          >
            <Menu size={20} />
          </button>

          <div className="relative hidden md:flex items-center w-full max-w-[380px]">
            <Search size={15} className="absolute left-3 text-zinc-400" />
            <input
              type="text"
              placeholder="Search dashboard..."
              className="h-9 w-full bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg pl-9 pr-4 text-sm focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-zinc-500"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          {/* Direct Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button className="hidden sm:flex p-2.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg relative">
            <Bell size={19} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white dark:border-zinc-950" />
          </button>

          <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800 mx-2 hidden sm:block" />

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2.5 pl-2 pr-1.5 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all outline-none group">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                AD
              </div>
              <div className="hidden sm:flex flex-col items-start mr-1">
                <span className="text-xs font-semibold leading-none dark:text-zinc-100">
                  Admin
                </span>
                <span className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider font-medium">
                  Online
                </span>
              </div>
              <ChevronDown
                size={14}
                className="text-zinc-400 transition-transform group-data-[state=open]:rotate-180"
              />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="w-56 mt-2 border-zinc-200 dark:border-zinc-800 shadow-xl rounded-xl"
            >
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-semibold leading-none">
                    Admin User
                  </p>
                  <p className="text-xs leading-none text-zinc-500">
                    superadmin@dev.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer gap-3 p-2.5 rounded-lg mx-1">
                <User size={16} /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer gap-3 p-2.5 rounded-lg mx-1">
                <Settings size={16} /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer gap-3 p-2.5 rounded-lg mx-1 text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/20">
                <LogOut size={16} /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
