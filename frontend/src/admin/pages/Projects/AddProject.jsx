import React, { useState } from "react";
import {
  Plus,
  X,
  Github,
  ExternalLink,
  Image as ImageIcon,
  Code2,
  Layers,
  CheckCircle2,
  Trash2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const AddProject = () => {
  const [techInput, setTechInput] = useState("");
  const [technologies, setTechnologies] = useState(["React", "Tailwind"]);

  const addTech = (e) => {
    if (e.key === "Enter" && techInput.trim()) {
      e.preventDefault();
      if (!technologies.includes(techInput)) {
        setTechnologies([...technologies, techInput.trim()]);
      }
      setTechInput("");
    }
  };

  const removeTech = (tech) => {
    setTechnologies(technologies.filter((t) => t !== tech));
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Create New Project
          </h2>
          <p className="text-sm text-zinc-500">
            Showcase your latest work to the world.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" className="text-zinc-500">
            Cancel
          </Button>
          <Button className="bg-zinc-900 dark:bg-zinc-50 dark:text-zinc-950 px-8">
            Publish Project
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Details */}
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Code2 size={18} className="text-primary" />
              <h3 className="font-semibold text-sm">Project Information</h3>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-zinc-400">
                Project Title
              </label>
              <Input placeholder="e.g. AI SaaS Dashboard" className="h-11" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-zinc-400">
                Description
              </label>
              <Textarea
                placeholder="What problem does this project solve? What did you build?"
                className="min-h-[120px] resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-400">
                  Category
                </label>
                <Select defaultValue="Full Stack">
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full Stack">Full Stack</SelectItem>
                    <SelectItem value="Frontend">Frontend</SelectItem>
                    <SelectItem value="Backend">Backend</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 dark:border-zinc-900 mt-6">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold">Featured</label>
                  <p className="text-[10px] text-zinc-500">Show in main hero</p>
                </div>
                <Switch />
              </div>
            </div>
          </section>

          {/* Tech Stack Selection */}
          <section className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Layers size={18} className="text-primary" />
              <h3 className="font-semibold text-sm">Technologies Used</h3>
            </div>

            <div className="space-y-3">
              <Input
                placeholder="Type a tech (e.g. Next.js) and press Enter"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={addTech}
              />
              <div className="flex flex-wrap gap-2 min-h-[40px] p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                {technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="gap-1 pr-1 py-1 text-xs transition-all hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  >
                    {tech}
                    <button
                      onClick={() => removeTech(tech)}
                      className="hover:text-red-500"
                    >
                      <X size={14} />
                    </button>
                  </Badge>
                ))}
                {technologies.length === 0 && (
                  <span className="text-xs text-zinc-400 p-1">
                    No tags added yet...
                  </span>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar: Media & Links */}
        <div className="space-y-6">
          {/* Image Preview */}
          <section className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="font-semibold text-sm mb-4">Project Cover</h3>
            <div className="aspect-video rounded-lg border-2 border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-primary hover:border-primary/50 transition-all cursor-pointer bg-zinc-50/50 dark:bg-zinc-900/50 overflow-hidden relative">
              <ImageIcon size={28} />
              <span className="text-[11px] font-medium">
                Upload Image (1200x630)
              </span>
            </div>
          </section>

          {/* Links Card */}
          <section className="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-semibold text-sm">Deployment Links</h3>
            <div className="space-y-3">
              <div className="relative">
                <Github
                  size={14}
                  className="absolute left-3 top-3 text-zinc-400"
                />
                <Input
                  placeholder="GitHub Repository URL"
                  className="pl-9 text-xs"
                />
              </div>
              <div className="relative">
                <ExternalLink
                  size={14}
                  className="absolute left-3 top-3 text-zinc-400"
                />
                <Input placeholder="Live Demo URL" className="pl-9 text-xs" />
              </div>
            </div>
          </section>

          {/* Checklist */}
          <div className="p-4 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/10">
            <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">
              Launch Check
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 size={14} className="text-green-500" /> Title &
                Description set
              </li>
              <li className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 size={14} className="text-green-500" /> Tech stack
                tags added
              </li>
              <li className="flex items-center gap-2 text-[11px] text-zinc-500">
                <div className="w-3.5 h-3.5 rounded-full border border-zinc-300 dark:border-zinc-700" />{" "}
                Live URL provided (Optional)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProject;
