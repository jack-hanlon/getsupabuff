"use client";

import {
  ArrowLeft,
  Clock,
  Users,
  Star,
  Calendar,
  Bookmark,
  BookmarkCheck,
  Play,
  Target,
  User,
  Dumbbell,
} from "lucide-react";
import { type Program } from "./ProgramCard";
import { getProgramThumbnailByID } from "@/app/api/proxima";
import { useEffect, useState } from "react";

interface ProgramDetailViewProps {
  program: Program;
  onBack: () => void;
  onToggleSave?: (programId: string) => void;
  onStartProgram?: (program: Program) => void;
  onAddToContext?: (program: Program) => void;
}

export function ProgramDetailView({
  program,
  onBack,
  onToggleSave,
  onStartProgram,
  onAddToContext,
}: ProgramDetailViewProps) {
  const [thumbnail, setThumbnail] = useState<Blob | undefined>(undefined);

  const getDifficultyColor = (difficulty: Program["difficulty"]) => {
    switch (difficulty) {
      case "Beginner":
        return "text-green-400 bg-green-400/10 border-green-400/20";
      case "Intermediate":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "Advanced":
        return "text-red-400 bg-red-400/10 border-red-400/20";
      default:
        return "text-slate-400 bg-slate-400/10 border-slate-400/20";
    }
  };

  const formatCompletedBy = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  useEffect(() => {
    const fetchThumbnail = async () => {
      const thumbnail = await getProgramThumbnailByID(program.id);
      setThumbnail(thumbnail);
    };
    fetchThumbnail();
  }, [program.id]);

  return (
    <div className="h-full bg-slate-950 overflow-y-auto">
      {/* Header */}
      <div className="bg-[#242424] p-4 flex items-center justify-between border-b border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Programs</span>
        </button>

        <button
          onClick={() => onToggleSave?.(program.id)}
          className="p-2 text-slate-400 hover:text-blue-400 transition-colors"
        >
          {program.isSaved ? (
            <BookmarkCheck className="w-5 h-5" />
          ) : (
            <Bookmark className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Program Header */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">
                {program.title}
              </h1>
              <p className="text-slate-300 text-sm mb-3">
                {program.description}
              </p>
              <span className="text-blue-400 text-sm font-medium">
                {program.category}
              </span>
            </div>
          </div>

          {/* Program Image */}
          <div className="w-full h-48 rounded-lg mb-4 overflow-hidden">
            {program.image && thumbnail ? (
              <img
                src={URL.createObjectURL(thumbnail)}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#D3D3D3] flex items-center justify-center">
                <span className="text-slate-500">Program Image</span>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {program.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#2E2E2E] text-slate-300 text-sm rounded-full border border-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-slate-300 text-sm font-medium">
                Duration
              </span>
            </div>
            <p className="text-white text-lg font-semibold">
              {program.duration}
            </p>
          </div>

          <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span className="text-slate-300 text-sm font-medium">
                Frequency
              </span>
            </div>
            <p className="text-white text-lg font-semibold">
              {program.workoutsPerWeek}x/week
            </p>
          </div>

          <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-slate-300 text-sm font-medium">Rating</span>
            </div>
            <p className="text-white text-lg font-semibold">
              {program.rating}/5
            </p>
          </div>

          <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-slate-300 text-sm font-medium">
                Completed
              </span>
            </div>
            <p className="text-white text-lg font-semibold">
              {formatCompletedBy(program.completedBy)}
            </p>
          </div>
        </div>

        {/* Difficulty & Time */}
        <div className="flex items-center justify-between">
          <div
            className={`px-4 py-2 rounded-lg border font-medium text-sm ${getDifficultyColor(
              program.difficulty
            )}`}
          >
            {program.difficulty} Level
          </div>
          <div className="text-slate-300 text-sm">
            ~{program.estimatedTimePerWorkout} min per workout
          </div>
        </div>

        {/* Overview */}
        <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
          <h2 className="text-white font-semibold mb-3">Overview</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {program.overview}
          </p>
        </div>

        {/* Goals */}
        <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="w-5 h-5 text-blue-400" />
            <h2 className="text-white font-semibold">Program Goals</h2>
          </div>
          <ul className="space-y-2">
            {program.goals.map((goal, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                <span className="text-slate-300 text-sm">{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weekly Schedule */}
        <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
          <div className="flex items-center space-x-2 mb-3">
            <Calendar className="w-5 h-5 text-blue-400" />
            <h2 className="text-white font-semibold">Weekly Schedule</h2>
          </div>
          <div className="space-y-2">
            {program.schedule.week.map((day, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-[#242424] rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400 font-medium text-sm w-16">
                    {day.day}
                  </span>
                  <span className="text-white text-sm">{day.workout}</span>
                </div>
                {day.duration > 0 && (
                  <span className="text-slate-400 text-sm">
                    {day.duration}min
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Equipment */}
        <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
          <div className="flex items-center space-x-2 mb-3">
            <Dumbbell className="w-5 h-5 text-blue-400" />
            <h2 className="text-white font-semibold">Required Equipment</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {program.equipment.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Trainer */}
        <div className="bg-[#2E2E2E] p-4 rounded-lg border border-slate-700">
          <div className="flex items-center space-x-2 mb-3">
            <User className="w-5 h-5 text-blue-400" />
            <h2 className="text-white font-semibold">Your Trainer</h2>
          </div>
          <div>
            <h3 className="text-white font-medium">{program.trainer.name}</h3>
            <p className="text-blue-400 text-sm">
              {program.trainer.credentials}
            </p>
            <p className="text-slate-400 text-sm">
              {program.trainer.experience} experience
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="sticky bottom-4 pt-4">
          <button
            onClick={() => onAddToContext?.(program)}
            className="w-full bg-[#006239] hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Add to Context</span>
          </button>
        </div>
      </div>
    </div>
  );
}
