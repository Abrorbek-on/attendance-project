"use client";
import React from "react";

type CalendarProps = {
  schedule: Date[];
  year: number;
  month: number;
};

export const Calendar: React.FC<CalendarProps> = ({ schedule, year, month }) => {
  const startOfMonth = new Date(year, month, 1);
  const endOfMonth = new Date(year, month + 1, 0);
  const totalDays = endOfMonth.getDate();
  const startDay = startOfMonth.getDay();
  const adjustedStartDay = startDay === 0 ? 6 : startDay - 1;

  const daysArray: (Date | null)[] = [];

  for (let i = 0; i < adjustedStartDay; i++) {
    daysArray.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    daysArray.push(new Date(year, month, day));
  }

  const scheduledStrings = schedule.map((d) => d.toISOString().split("T")[0]);

  return (
    <div className="border rounded-lg overflow-hidden mt-4 shadow-md">
      <div className="grid grid-cols-7 bg-gray-200 text-center font-semibold text-sm">
        {["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"].map((day, idx) => (
          <div key={idx} className="py-2 border-r last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 text-center text-sm">
        {daysArray.map((date, idx) => {
          if (!date) {
            return <div key={idx} className="h-12 border p-1 bg-gray-100"></div>;
          }

          const dateStr = date.toISOString().split("T")[0];
          const isLessonDay = scheduledStrings.includes(dateStr);

          return (
            <div
              key={idx}
              className={`h-12 border flex items-center justify-center ${
                isLessonDay ? "bg-yellow-300 font-bold" : ""
              }`}
            >
              {date.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
};
