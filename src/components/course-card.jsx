"use client";

import { Trash2 } from "lucide-react";

export function CourseCard({ course, gradeInfo, onDelete }) {
  const getGradeColor = (gpa) => {
    if (gpa >= 3.7) return "bg-green-100 text-green-700 border-green-300";
    if (gpa >= 3.0) return "bg-blue-100 text-blue-700 border-blue-300";
    if (gpa >= 2.0) return "bg-amber-100 text-amber-700 border-amber-300";
    if (gpa >= 1.0) return "bg-orange-100 text-orange-700 border-orange-300";
    return "bg-red-100 text-red-700 border-red-300";
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 sm:p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {course.name}
          </h3>
          <div className="flex flex-wrap gap-3 sm:gap-4 text-sm text-muted-foreground mb-3">
            <span>
              Grade:{" "}
              <span className="font-medium text-foreground">
                {course.grade}
              </span>
            </span>
            <span>
              Credit Hours:{" "}
              <span className="font-medium text-foreground">
                {course.creditHours}
              </span>
            </span>
          </div>
        </div>
        <div
          className={`px-4 py-2 rounded-lg border font-semibold text-center min-w-20 ${getGradeColor(
            gradeInfo.gpa
          )}`}
        >
          <div className="text-xl">{gradeInfo.letter}</div>
          <div className="text-xs mt-1">{gradeInfo.gpa.toFixed(1)}</div>
        </div>
      </div>
      <button
        onClick={onDelete}
        className="mt-4 w-full flex items-center justify-center gap-2 px-3 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors text-sm font-medium cursor-pointer"
      >
        <Trash2 className="w-4 h-4" />
        Delete
      </button>
    </div>
  );
}
