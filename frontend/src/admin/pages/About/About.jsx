import React, { useState } from "react";
import {
  Save,
  BookOpen,
  Award,
  Plus,
  Trash2,
  History,
  UserCircle,
  GraduationCap,
  GripVertical,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const AboutManagement = () => {
  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-8 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            About Me & Education
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Refine your story and manage your academic milestones.
          </p>
        </div>
        <Button className="bg-zinc-900 dark:bg-zinc-50 dark:text-zinc-950 px-6 gap-2">
          <Save size={16} /> Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: BIO & STORY (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center gap-2">
              <UserCircle size={16} className="text-zinc-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                My Story Editor
              </span>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  Section Subtitle
                </label>
                <Input
                  defaultValue="A passionate full-stack developer..."
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  Detailed Biography
                </label>
                <Textarea
                  className="min-h-[350px] leading-relaxed resize-none bg-transparent"
                  defaultValue="I'm a Computing and Information Technology student with a deep passion for creating elegant solutions..."
                />
                <p className="text-[10px] text-zinc-400 italic text-right">
                  Markdown supported
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ACADEMIC TIMELINE (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-zinc-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  Academic Excellence
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-7 text-[10px] gap-1 px-2 uppercase font-bold tracking-tighter"
              >
                <Plus size={12} /> Add Entry
              </Button>
            </div>

            <div className="p-6 space-y-4">
              {/* Timeline Entry 1 */}
              <div className="group relative border border-zinc-100 dark:border-zinc-800 rounded-xl p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all bg-zinc-50/30 dark:bg-zinc-900/20">
                <div className="flex gap-4">
                  <div className="mt-1 text-zinc-300 group-hover:text-zinc-500 cursor-grab active:cursor-grabbing">
                    <GripVertical size={18} />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">
                          Year / Period
                        </label>
                        <Input
                          defaultValue="2025 - Continue"
                          className="h-8 text-xs font-medium"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">
                          Icon Type
                        </label>
                        <select className="w-full h-8 bg-transparent border border-input rounded-md px-2 text-xs">
                          <option>BookOpen (Degree)</option>
                          <option>Award (Diploma)</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">
                          Degree Title
                        </label>
                        <Input
                          defaultValue="Bachelor's Degree"
                          className="h-8 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase">
                          Institution
                        </label>
                        <Input
                          defaultValue="Philips University"
                          className="h-8 text-xs"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">
                        Short Summary
                      </label>
                      <Input
                        defaultValue="Focus on software engineering..."
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>
                  <button className="text-zinc-300 hover:text-red-500 transition-colors self-start p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Timeline Entry 2 */}
              <div className="group relative border border-zinc-100 dark:border-zinc-800 rounded-xl p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                <div className="flex gap-4">
                  <div className="mt-1 text-zinc-300">
                    <GripVertical size={18} />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold">
                        Diploma in Engineering
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Shariatpur Polytechnic Institute (2016-2020)
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-[11px]"
                    >
                      Edit Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Productivity Tip */}
          <div className="p-4 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 flex items-center gap-4 text-zinc-500">
            <History size={20} className="shrink-0" />
            <p className="text-xs leading-relaxed italic">
              "Your timeline shows your growth. Try to keep descriptions
              concise—around 2 lines—to maintain the visual flow of the timeline
              line on your portfolio."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutManagement;
