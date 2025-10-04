"use client";

import { useState, useEffect } from "react";
import { Calendar } from "../components/Calendar";
import { MenuBar } from "../components/MenuBar";
import { WorkoutsTray } from "../components/WorkoutsTray";
import { ChatDialog } from "../components/ChatDialog";
import { ProgramsView } from "../components/ProgramsView";
import { Mic, Settings } from "lucide-react";
import {
  loadDummyWorkouts,
  getUpcomingWorkouts,
  getWorkoutsForDate,
  loadDummyChatMessages,
  loadDummyPrograms,
} from "../utils/loadDummyData";
import { type Workout } from "../components/WorkoutCard";
import { type ChatMessage } from "../components/ChatDialog";
import { type Program } from "../components/ProgramCard";
import { useExplorePagePrograms } from "@/app/api/hooks";


export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 10, 6)); // Oct 31, 2025
  const [activeTab, setActiveTab] = useState<"programs" | "chat" | "calendar">(
    "programs"
  );
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [chatContext, setChatContext] = useState<Program | null>(null);
  const { data: proxima_programs, isLoading, error } = useExplorePagePrograms(undefined, 10, 0);



  useEffect(() => {
    const dummyWorkouts = loadDummyWorkouts();
    setWorkouts(dummyWorkouts);

    // Optionally load dummy chat messages for development
    // Remove or comment out this line in production
    const dummyMessages = loadDummyChatMessages();
    setChatMessages(dummyMessages);
  }, []);
  // Update programs when proxima_programs data changes
  useEffect(() => {
    if (proxima_programs) {
      setPrograms(proxima_programs);
    }
  }, [proxima_programs]);

  const handleAddToContext = (program: Program) => {
    setChatContext(program);
    setActiveTab("chat");
  };

  const handleRemoveContext = () => {
    setChatContext(null);
  };

  return (
    <div className="h-screen bg-[#121212] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-[#242424] p-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#006239] rounded-lg flex items-center justify-center">
            {/** biome-ignore lint/performance/noImgElement: false positive */}
            <span className="text-white font-bold text-sm"><img src="/supabuff.png" alt="Proxima Fitness" className="w-8 h-8" /></span>
          </div>
          <span className="text-white font-semibold font-inter text-lg">SupaBuff</span>
        </div>

        <div className="flex items-center space-x-3">
          {/* <button className="bg-[#006239] hover:bg-gray-700 px-4 py-2 rounded-full flex items-center space-x-2 transition-colors">
            <Mic className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Feedback</span>
          </button> */}
          <button className="p-2 hover:bg-[#2E2E2E] rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>


      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        
        {activeTab === "calendar" && (
          <div className="h-full flex flex-col">
            <div className="p-4 flex-shrink-0">
              <h1 className="text-2xl font-semibold text-white mb-6">
                Training Calendar
              </h1>
            </div>

            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-shrink-0">
                <Calendar
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                  workouts={workouts}
                />
              </div>

              <div className="flex-1 overflow-hidden">
                <WorkoutsTray
                  workouts={getWorkoutsForDate(workouts, selectedDate)}
                  selectedDate={selectedDate}
                />
              </div>
            </div>
          </div>
        )}
        {activeTab === "programs" && (
          <div className="h-full">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-white">Loading programs...</div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-red-400">Error loading programs: {error.message}</div>
              </div>
            ) : (
              
                  <ProgramsView
                programs={programs}
                onToggleSave={(programId) => {
                  setPrograms((prev) =>
                    prev.map((p) =>
                      p.id === programId ? { ...p, isSaved: !p.isSaved } : p
                    )
                  );
                }}
                onStartProgram={(program) => {
                  console.log("Starting program:", program.title);
                  // TODO: Implement program start logic
                }}
                onAddToContext={handleAddToContext}
              />
              
            )}
          </div>
        )}
        {activeTab === "chat" && (
          <div className="h-full">
            <ChatDialog messages={chatMessages} context={chatContext} onRemoveContext={handleRemoveContext} />
          </div>
        )}
      </div>

      {/* Bottom Menu Bar */}
      <div className="flex-shrink-0">
        <MenuBar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
