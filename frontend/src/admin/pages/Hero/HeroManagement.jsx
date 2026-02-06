import React, { useState } from "react";
import {
  Save,
  Image as ImageIcon,
  Type,
  Link as LinkIcon,
  Eye,
  Github,
  Linkedin,
  Mail,
  Smartphone,
  Globe,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const HeroManagement = () => {
  // Local state to simulate live editing
  const [formData, setFormData] = useState({
    name: "Shohag Miah",
    title: "Full Stack Developer",
    bio: "Computing and Information Technology student with 3.5 years of web development experience...",
    github: "https://github.com/shohag",
    linkedin: "https://linkedin.com/in/shohag",
    email: "shohag@example.com",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Hero Content</h1>
          <p className="text-sm text-zinc-500">
            Update your name, bio, and social links here.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 rounded-lg">
            <Eye size={16} /> Preview Site
          </Button>
          <Button className="gap-2 bg-primary text-white rounded-lg shadow-lg shadow-primary/20">
            <Save size={16} /> Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* EDIT FORM (8 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Identity Section */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center gap-2 font-semibold text-xs uppercase tracking-widest text-zinc-500">
              <Type size={14} /> Identity & Intro
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    Your Name
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    Professional Title
                  </label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="bg-transparent"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  Short Bio
                </label>
                <Textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                  className="bg-transparent resize-none focus:ring-1"
                />
              </div>
            </div>
          </div>

          {/* Social Links Section */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center gap-2 font-semibold text-xs uppercase tracking-widest text-zinc-500">
              <Globe size={14} /> Connect & Socials
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <Github size={14} /> GitHub URL
                  </div>
                  <Input
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <Linkedin size={14} /> LinkedIn URL
                  </div>
                  <Input
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <Mail size={14} /> Public Email
                  </div>
                  <Input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <LinkIcon size={14} /> Resume File URL
                  </div>
                  <Input placeholder="Link to PDF" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PREVIEW & MEDIA (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Mobile-Style Live Preview */}
          <div className="bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] p-3 border-[8px] border-zinc-300 dark:border-zinc-800 shadow-2xl relative overflow-hidden h-[500px]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-300 dark:bg-zinc-800 rounded-b-xl z-10" />
            <div className="bg-white dark:bg-zinc-950 h-full w-full rounded-[2rem] overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-blue-500 p-1 mb-4">
                <div className="w-full h-full rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
                  <ImageIcon className="text-zinc-400" />
                </div>
              </div>
              <p className="text-primary text-[10px] font-bold">Hi, I'm</p>
              <h3 className="text-lg font-bold mt-1">
                {formData.name || "Name"}
              </h3>
              <p className="text-xs text-zinc-500 font-medium">
                {formData.title || "Title"}
              </p>
              <p className="text-[10px] text-zinc-400 mt-3 px-4 line-clamp-3">
                {formData.bio || "No bio entered..."}
              </p>

              <div className="flex gap-2 mt-4">
                <div className="w-16 h-6 bg-primary rounded text-[8px] flex items-center justify-center text-white">
                  Work
                </div>
                <div className="w-16 h-6 border border-zinc-200 rounded text-[8px] flex items-center justify-center">
                  CV
                </div>
              </div>
            </div>
          </div>

          {/* Image Upload Area */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 flex flex-col items-center justify-center text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 m-4 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <ImageIcon size={20} className="text-zinc-500" />
              </div>
              <p className="text-xs font-bold">Replace Hero Image</p>
              <p className="text-[10px] text-zinc-400 mt-1">
                Recommended: 1:1 Aspect Ratio
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroManagement;
