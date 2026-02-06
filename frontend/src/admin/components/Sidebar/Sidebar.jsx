import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Code2,
  Briefcase,
  Layers,
  Home,
  LogOut,
  ChevronRight,
  Plus,
  LayoutList,
  ShieldCheck,
} from "lucide-react";

const Sidebar = () => {
  const { pathname } = useLocation();

  // 1. Logic to find which parent should be open based on the current URL
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const currentParent = menuItems.find((item) =>
      item.submenu?.some((sub) => pathname.startsWith(sub.path)),
    );
    if (currentParent) {
      setOpenMenu(currentParent.name);
    }
  }, [pathname]); // Runs every time the URL changes

  const handleToggle = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Hero Section",
      icon: <Home size={20} />,
      submenu: [
        {
          name: "Manage Content",
          path: "/admin/hero-management",
          icon: <LayoutList size={16} />,
        },
      ],
    },
    {
      name: "About Me",
      icon: <User size={20} />,
      submenu: [
        {
          name: "Personal Info",
          path: "/admin/about",
          icon: <LayoutList size={16} />,
        },
        {
          name: "Update Bio",
          path: "/admin/about/edit",
          icon: <Plus size={16} />,
        },
      ],
    },
    {
      name: "Skills",
      icon: <Code2 size={20} />,
      submenu: [
        {
          name: "All Skills",
          path: "/admin/skills",
          icon: <LayoutList size={16} />,
        },
        {
          name: "Add New Skill",
          path: "/admin/skills/add-project",
          icon: <Plus size={16} />,
        },
      ],
    },
    {
      name: "Works",
      icon: <Briefcase size={20} />,
      submenu: [
        {
          name: "Project Gallery",
          path: "/admin/works",
          icon: <LayoutList size={16} />,
        },
        {
          name: "Add Project",
          path: "/admin/works/add-project",
          icon: <Plus size={16} />,
        },
      ],
    },
    {
      name: "Services",
      icon: <Layers size={20} />,
      submenu: [
        {
          name: "Service List",
          path: "/admin/services",
          icon: <LayoutList size={16} />,
        },
        {
          name: "Add Service",
          path: "/admin/services/add",
          icon: <Plus size={16} />,
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 w-full lg:w-72">
      {/* Brand Header */}
      <div className="px-6 py-10">
        <Link to="/admin/dashboard" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="truncate">
            <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase truncate">
              Portfolio
            </h2>
            <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest truncate">
              Admin Control
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item, idx) => {
            const hasSubmenu = !!item.submenu;
            const isOpen = openMenu === item.name;
            const isParentActive = item.submenu?.some(
              (sub) => pathname === sub.path,
            );

            return (
              <li key={idx}>
                {hasSubmenu ? (
                  <div className="flex flex-col">
                    <button
                      onClick={() => handleToggle(item.name)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group ${
                        isOpen || isParentActive
                          ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold"
                          : "text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`${isOpen || isParentActive ? "text-primary" : "text-zinc-400 group-hover:text-zinc-600"}`}
                        >
                          {item.icon}
                        </span>
                        {item.name}
                      </div>
                      <ChevronRight
                        size={14}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-1" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <ul className="overflow-hidden ml-5 pl-4 border-l border-zinc-200 dark:border-zinc-800 space-y-1">
                        {item.submenu.map((sub, sIdx) => (
                          <li key={sIdx}>
                            <NavLink
                              to={sub.path}
                              className={({ isActive }) =>
                                `flex items-center gap-2 px-3 py-2 rounded-md text-xs transition-colors ${
                                  isActive
                                    ? "text-primary font-bold bg-primary/5"
                                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                                }`
                              }
                            >
                              {sub.icon}
                              {sub.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                        isActive
                          ? "bg-primary text-white shadow-md shadow-primary/20"
                          : "text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                      }`
                    }
                  >
                    {item.icon}
                    {item.name}
                  </NavLink>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 mt-auto border-t border-zinc-100 dark:border-zinc-900">
        <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all group">
          <LogOut
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
