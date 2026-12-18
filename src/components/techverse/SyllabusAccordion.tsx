"use client";

import { useState } from "react";
import { BookOpen, ChevronDown, FlaskConical } from "lucide-react";
import type { SyllabusModule } from "@/data/techverse";

interface SyllabusAccordionProps {
  modules: SyllabusModule[];
}

export function SyllabusAccordion({ modules }: SyllabusAccordionProps) {
  const [openModules, setOpenModules] = useState<number[]>([1]);

  const toggleModule = (moduleNumber: number) => {
    setOpenModules((prev) =>
      prev.includes(moduleNumber)
        ? prev.filter((n) => n !== moduleNumber)
        : [...prev, moduleNumber]
    );
  };

  const expandAll = () => setOpenModules(modules.map((m) => m.moduleNumber));
  const collapseAll = () => setOpenModules([]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
            Complete Module-Wise Syllabus
          </h2>
          <p className="mt-1 text-xs text-charcoal-800/70">
            {openModules.length} of {modules.length} modules expanded
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="rounded-full border border-beige-100 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-900 transition-colors hover:border-rose-500 hover:text-rose-600"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="rounded-full border border-beige-100 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-900 transition-colors hover:border-rose-500 hover:text-rose-600"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Quick Module Progress / Navigation Bar */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {modules.map((mod) => {
          const isOpen = openModules.includes(mod.moduleNumber);
          return (
            <button
              key={mod.moduleNumber}
              type="button"
              onClick={() => toggleModule(mod.moduleNumber)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                isOpen
                  ? "bg-charcoal-900 text-white"
                  : "border border-beige-100 bg-ivory-50 text-charcoal-800 hover:border-rose-500"
              }`}
            >
              M{String(mod.moduleNumber).padStart(2, "0")}
            </button>
          );
        })}
      </div>

      {/* Expandable Modules */}
      <div className="mt-5 space-y-3">
        {modules.map((mod) => {
          const isOpen = openModules.includes(mod.moduleNumber);
          return (
            <div
              key={mod.moduleNumber}
              className="overflow-hidden rounded-2xl border border-beige-100 bg-ivory-50"
            >
              <button
                type="button"
                onClick={() => toggleModule(mod.moduleNumber)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-charcoal-900 text-xs font-semibold text-white">
                    {String(mod.moduleNumber).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal-900">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-charcoal-800/65">
                      {mod.topics.length} topics &bull; 1 practical lab
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-charcoal-800/70 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-beige-100 bg-white px-6 py-5">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-charcoal-800/85"
                      >
                        <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-beige-100 bg-ivory-50 p-3.5 text-xs text-charcoal-800/85">
                    <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <span className="font-semibold text-charcoal-900">
                        Practical Lab Exercise:{" "}
                      </span>
                      <span>{mod.labExercise}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
