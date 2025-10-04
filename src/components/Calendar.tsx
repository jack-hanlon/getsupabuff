"use client";

import { useState } from "react";
import { CalendarControls } from "./CalendarControls";
import { CalendarDay } from "./CalendarDay";
import { type Workout } from "./WorkoutCard";

interface CalendarProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  workouts?: Workout[];
}

export function Calendar({
  selectedDate,
  onDateSelect,
  workouts = [],
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9)); // July 2025

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);

  // Helper function to check if a date has workouts
  const hasWorkoutOnDate = (date: Date): boolean => {
    return workouts.some((workout) => {
      const workoutDate = workout.date;
      return (
        workoutDate.getFullYear() === date.getFullYear() &&
        workoutDate.getMonth() === date.getMonth() &&
        workoutDate.getDate() === date.getDate()
      );
    });
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  return (
    <div className="bg-[#242424] text-white px-3 py-2">
      <CalendarControls
        currentMonth={`${
          monthNames[currentMonth.getMonth()]
        } ${currentMonth.getFullYear()}`}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
      />

      <div className="mt-3">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-0.5 mb-1">
          {dayNames.map((day) => (
            <div
              key={day}
              className="text-center text-xs text-slate-400 font-medium py-1 h-6 flex items-center justify-center"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-0.5 max-h-64">
          {days.map((day, index) => (
            <div key={index} className="h-10 w-full">
              <CalendarDay
                date={day}
                isCurrentMonth={day.getMonth() === currentMonth.getMonth()}
                isSelected={
                  selectedDate &&
                  day.getDate() === selectedDate.getDate() &&
                  day.getMonth() === selectedDate.getMonth() &&
                  day.getFullYear() === selectedDate.getFullYear()
                }
                isToday={day.toDateString() === new Date().toDateString()}
                hasWorkout={hasWorkoutOnDate(day)}
                onClick={() => onDateSelect?.(day)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
