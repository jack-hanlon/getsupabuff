"use client";

import { useEffect, useState } from "react";
import { ProgramCarousel } from "./ProgramCarousel";
import { ProgramDetailView } from "./ProgramDetailView";
import { type Program } from "./ProgramCard";
import { useExplorePagePrograms } from "@/app/api/hooks";
import { liteClient as algoliasearch } from "algoliasearch/lite";
import instantsearch from "instantsearch.js";

import { searchBox, hits } from "instantsearch.js/es/widgets";
import { applicationId, searchApiKey } from "@/app/api";

// Function to convert Algolia search hit to Program object
const convertHitToProgram = (hit: any): Program => {
  return {
    id: hit.objectID || hit.id || '',
    title: hit.title || hit.name || 'Untitled Program',
    description: hit.description || hit.details || '',
    duration: hit.duration || hit.program_length ? `${hit.program_length} weeks` : 'Unknown',
    difficulty: hit.difficulty || 'Beginner',
    workoutsPerWeek: hit.workoutsPerWeek || hit.workouts_per_week || 3,
    estimatedTimePerWorkout: hit.estimatedTimePerWorkout || hit.workout_duration || 30,
    category: hit.category || hit.specialization?.[0] || 'General',
    image: hit.image || hit.thumbnail,
    tags: hit.tags || hit.specialization || [],
    isRecommended: hit.isRecommended || false,
    isSaved: hit.isSaved || false,
    rating: hit.rating || 4.5,
    completedBy: hit.completedBy || hit.saves * 10 || 0,
    overview: hit.overview || hit.description || hit.details || '',
    goals: hit.goals || [],
    schedule: hit.schedule || {
      week: [
        { day: 'Monday', workout: 'Upper Body', duration: 45 },
        { day: 'Wednesday', workout: 'Lower Body', duration: 45 },
        { day: 'Friday', workout: 'Full Body', duration: 60 }
      ]
    },
    equipment: hit.equipment || ['Basic Equipment'],
    trainer: hit.trainer || {
      name: 'Proxima AI',
      credentials: 'AI-Powered Training',
      experience: 'Advanced'
    }
  };
};
// Custom dark mode styling for Algolia widgets

interface ProgramsViewProps {
  programs: Program[];
  onToggleSave?: (programId: string) => void;
  onStartProgram?: (program: Program) => void;
  onAddToContext?: (program: Program) => void;
}

export function ProgramsView({
  programs,
  onToggleSave,
  onStartProgram,
  onAddToContext,
}: ProgramsViewProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);  

  // Filter programs into recommended and saved
  const recommendedPrograms = programs;//.filter((p) => p.isRecommended);
  const savedPrograms = programs; // .filter((p) => p.isSaved);


  useEffect(() => {
    const searchClient = algoliasearch(
      applicationId,
      searchApiKey,
    );

    const search = instantsearch({
      indexName: "supabuff",
      searchClient,
      searchFunction(helper) {
        // Only search if query is not empty
        if (helper.state.query === "") {
          document.querySelector("#hits")!.innerHTML = ""; // clear hits
          return;
        }
        helper.search();
      },

    });

    search.addWidgets([
      searchBox({
        container: "#searchbox",
        placeholder: "Search Programs...",
      }),

      hits({
        container: "#hits",
        templates: {
          item: (hit) => {
            const program = convertHitToProgram(hit);
            return `
              <div class="search-result-item cursor-pointer p-4 bg-[#1f3721] border border-[#375139] rounded-lg mb-3 hover:bg-[#375138] hover:border-[#4c634b] transition-all duration-200" 
                   data-program-id="${program.id}"
                   data-program-title="${program.title}"
                   data-program-description="${program.description}"
                   data-program-duration="${program.duration}"
                   data-program-difficulty="${program.difficulty}"
                   data-program-category="${program.category}"
                   data-program-workouts-per-week="${program.workoutsPerWeek}">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="text-white font-semibold text-sm mb-1">${program.title}</h3>
                  <span class="text-slate-400 text-xs">${program.category}</span>
                </div>
                <p class="text-slate-300 text-xs mb-2 line-clamp-2">${program.description}</p>
                <div class="flex items-center justify-between text-xs">
                  <div class="flex items-center space-x-2">
                    <span class="text-slate-400">${program.duration}</span>
                    <span class="text-slate-400">•</span>
                    <span class="text-slate-400">${program.workoutsPerWeek}x/week</span>
                  </div>
                  <span class="px-2 py-1 bg-[#3ECF8E] text-black text-xs rounded-md difficulty-badge">${program.difficulty}</span>
                </div>
              </div>
            `;
          },
        },
      }),
    ]);

    // Add click handler for search results
    const handleSearchResultClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const searchResultItem = target.closest('.search-result-item');
      
      if (searchResultItem) {
        const programId = searchResultItem.getAttribute('data-program-id');
        const programTitle = searchResultItem.getAttribute('data-program-title');
        
        if (programId && programTitle) {
          // Find the program in the existing programs array or create a basic one
          let selectedProgram = programs.find(p => p.id === programId);
          
          if (!selectedProgram) {
            // Create a program object from the search result data attributes
            selectedProgram = {
              id: programId,
              title: programTitle,
              description: searchResultItem.getAttribute('data-program-description') || '',
              duration: searchResultItem.getAttribute('data-program-duration') || 'Unknown',
              difficulty: (searchResultItem.getAttribute('data-program-difficulty') as Program['difficulty']) || 'Beginner',
              workoutsPerWeek: parseInt(searchResultItem.getAttribute('data-program-workouts-per-week') || '3'),
              estimatedTimePerWorkout: 30,
              category: searchResultItem.getAttribute('data-program-category') || 'General',
              image: undefined,
              tags: [],
              isRecommended: false,
              isSaved: false,
              rating: 4.5,
              completedBy: 0,
              overview: searchResultItem.getAttribute('data-program-description') || '',
              goals: [],
              schedule: {
                week: [
                  { day: 'Monday', workout: 'Upper Body', duration: 45 },
                  { day: 'Wednesday', workout: 'Lower Body', duration: 45 },
                  { day: 'Friday', workout: 'Full Body', duration: 60 }
                ]
              },
              equipment: ['Basic Equipment'],
              trainer: {
                name: 'Proxima AI',
                credentials: 'AI-Powered Training',
                experience: 'Advanced'
              }
            };
          }
          
          setSelectedProgram(selectedProgram);
        }
      }
    };

    // Add event listener for search result clicks
    document.addEventListener('click', handleSearchResultClick);

    search.start();

    return () => {
      document.removeEventListener('click', handleSearchResultClick);
      search.dispose(); // cleanup on unmount
    };
  }, [programs]);


  const handleSelectProgram = (program: Program) => {
    setSelectedProgram(program);
  };

  const handleBackToList = () => {
    setSelectedProgram(null);
  };

  // If a program is selected, show the detail view
  if (selectedProgram) {
    return (
      <ProgramDetailView
        program={selectedProgram}
        onBack={handleBackToList}
        onToggleSave={onToggleSave}
        onStartProgram={onStartProgram}
        onAddToContext={onAddToContext}
      />
    );
  }

  // Otherwise, show the program list with carousels
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4">
        {/* <h1 className="text-2xl font-semibold text-white mb-6">Programs</h1> */}

        <div className="py-2">
        <div id="searchbox"/>
        <div id="hits" />
      </div>
        <div className="space-y-6">
          <ProgramCarousel
            title="Recommended Programs"
            programs={recommendedPrograms}
            onSelectProgram={handleSelectProgram}
            onToggleSave={onToggleSave}
          />

          <ProgramCarousel
            title="Saved Programs"
            programs={savedPrograms}
            onSelectProgram={handleSelectProgram}
            onToggleSave={onToggleSave}
          />
        </div>
      </div>
    </div>
  );
}
