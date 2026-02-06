import React from "react";
import {
  BarChart3,
  Layers,
  ExternalLink,
  Clock,
  CheckCircle2,
  Eye,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  // Mock data for the overview
  const stats = [
    {
      title: "Total Projects",
      value: "12",
      icon: Layers,
      trend: "+2 this month",
      color: "text-blue-600",
    },
    {
      title: "Portfolio Views",
      value: "1,284",
      icon: Eye,
      trend: "+12.5%",
      color: "text-emerald-600",
    },
    {
      title: "Inquiries",
      value: "7",
      icon: MessageSquare,
      trend: "3 new",
      color: "text-amber-600",
    },
    {
      title: "Live Status",
      value: "99.9%",
      icon: CheckCircle2,
      trend: "Healthy",
      color: "text-purple-600",
    },
  ];

  const recentProjects = [
    { name: "E-Commerce Platform", date: "2 mins ago", status: "Published" },
    { name: "Weather Dashboard", date: "4 hours ago", status: "Draft" },
    { name: "Social Media App", date: "Yesterday", status: "Published" },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, Admin
        </h1>
        <p className="text-zinc-500 text-sm">
          Here is what's happening with your portfolio today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card
            key={i}
            className="border-zinc-200 dark:border-zinc-800 shadow-sm"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-black uppercase tracking-widest text-zinc-500">
                {stat.title}
              </CardTitle>
              <stat.icon size={16} className={stat.color} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1">
                <TrendingUp size={10} className="text-emerald-500" />
                {stat.trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Activity */}
        <Card className="lg:col-span-4 border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle className="text-sm font-bold">
              Recent Project Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentProjects.map((project, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                      <Clock size={14} className="text-zinc-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{project.name}</p>
                      <p className="text-xs text-zinc-400">{project.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        project.status === "Published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 text-xs h-9">
              View All Projects
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions & Links */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 overflow-hidden relative">
            <CardHeader>
              <CardTitle className="text-sm font-bold">
                Go to Live Site
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs opacity-70">
                View your portfolio as your visitors see it.
              </p>
              <Button className="w-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white gap-2 text-xs h-9 hover:opacity-90 transition-opacity">
                Open Portfolio <ExternalLink size={14} />
              </Button>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <BarChart3 size={120} />
            </div>
          </Card>

          <Card className="border-zinc-200 dark:border-zinc-800">
            <CardHeader>
              <CardTitle className="text-sm font-bold">System Health</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Database connection</span>
                  <span className="text-emerald-500 font-bold">Connected</span>
                </li>
                <li className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Storage usage</span>
                  <span className="font-bold">12%</span>
                </li>
                <li className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">API Latency</span>
                  <span className="font-bold">24ms</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
