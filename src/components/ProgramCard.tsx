import { getProgramThumbnailByID } from "@/app/api/proxima";
import {
  Clock,
  Users,
  Star,
  Calendar,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  workoutsPerWeek: number;
  estimatedTimePerWorkout: number;
  category: string;
  image?: string;
  tags: string[];
  isRecommended: boolean;
  isSaved: boolean;
  rating: number;
  completedBy: number;
  overview: string;
  goals: string[];
  schedule: {
    week: Array<{
      day: string;
      workout: string;
      duration: number;
    }>;
  };
  equipment: string[];
  trainer: {
    name: string;
    credentials: string;
    experience: string;
  };
}

interface ProgramCardProps {
  program: Program;
  onSelect?: (program: Program) => void;
  onToggleSave?: (programId: string) => void;
}

export function ProgramCard({
  program,
  onSelect,
  onToggleSave,
}: ProgramCardProps) {
  const [thumbnail, setThumbnail] = useState<Blob | undefined>(undefined);
  const getDifficultyColor = (difficulty: Program["difficulty"]) => {
    switch (difficulty) {
      case "Beginner":
        return "text-green-400 bg-green-400/10";
      case "Intermediate":
        return "text-yellow-400 bg-yellow-400/10";
      case "Advanced":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-slate-400 bg-slate-400/10";
    }
  };

  useEffect(() => {
    const fetchThumbnail = async () => {
      const thumbnail = await getProgramThumbnailByID(program.id);
      setThumbnail(thumbnail);
    };
    fetchThumbnail();
  }, [program.id]);

  const formatCompletedBy = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div className="bg-[#2E2E2E] rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition-all duration-200 hover:shadow-lg w-72 flex-shrink-0">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-sm mb-1 truncate">
            {program.title}
          </h3>
          <span className="text-slate-400 text-xs">{program.category}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave?.(program.id);
          }}
          className="p-1 text-slate-400 hover:text-blue-400 transition-colors ml-2"
        >
          {program.isSaved ? (
            <BookmarkCheck className="w-4 h-4" />
          ) : (
            <Bookmark className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Program Image */}
      <div className="w-full h-32 rounded-lg mb-3 overflow-hidden">
      {program.image && thumbnail ? (
          <img
            src={URL.createObjectURL(thumbnail)}
            alt={program.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#D3D3D3] flex items-center justify-center">
            <span className="text-slate-500 text-xs">Program Image</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-slate-300 text-xs mb-3 line-clamp-2">
        {program.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-3">
        {program.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-[#3ECF8E] text-black text-xs rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span className="text-slate-300">{program.duration}</span>
          </div>
          <span
            className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(
              program.difficulty
            )}`}
          >
            {program.difficulty}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            <span className="text-slate-300">
              {program.workoutsPerWeek}x/week
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span className="text-slate-300">
              {program.estimatedTimePerWorkout}min
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-slate-300">{program.rating}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3 text-slate-400" />
            <span className="text-slate-300">
              {formatCompletedBy(program.completedBy)}
            </span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={() => onSelect?.(program)}
        className="w-full bg-[#006239] hover:bg-gray-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
      >
        View Program
      </button>
    </div>
  );
}
