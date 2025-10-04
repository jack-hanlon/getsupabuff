"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProgramCard, type Program } from "./ProgramCard";

interface ProgramCarouselProps {
  title: string;
  programs: Program[];
  onSelectProgram?: (program: Program) => void;
  onToggleSave?: (programId: string) => void;
}

export function ProgramCarousel({
  title,
  programs,
  onSelectProgram,
  onToggleSave,
}: ProgramCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  if (programs.length === 0) {
    return (
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>
        <div className="bg-[#2E2E2E] border-2 border-dashed border-slate-700 rounded-lg p-8 text-center">
          <p className="text-slate-400 text-sm">No programs available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">{title}</h2>

        {programs.length > 1 && (
          <div className="flex items-center space-x-2">
            <button
              onClick={scrollLeft}
              className="p-2 bg-[#2E2E2E] hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollRight}
              className="p-2 bg-[#2E2E2E] hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {programs.map((program) => (
          <ProgramCard
            key={program.id}
            program={program}
            onSelect={onSelectProgram}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </div>
  );
}
