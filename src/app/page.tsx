"use client";
import { Calendar } from "@/Components/Calendar";
import { useState } from "react";

export default function Home() {
  const [startDate, setStartDate] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [months, setMonths] = useState<number>(1);
  const [attendance, setAttendance] = useState<Date[]>([]);

  const handleCheckboxChange = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const generateAttendance = async () => {
    if (!startDate || isNaN(months) || selectedDays.length === 0) {
      alert("Iltimos, barcha maydonlarni to‘ldiring");
      return;
    }

    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startDate, selectedDays, months }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      setAttendance(data.attendance.map((d: string) => new Date(d)));
    } catch (error) {
      console.error("attendance fetch error:", error);
    }
  };

  const groupedByMonth: { [key: string]: Date[] } = {};
  attendance.forEach((date) => {
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    if (!groupedByMonth[key]) groupedByMonth[key] = [];
    groupedByMonth[key].push(date);
  });

  const start = startDate ? new Date(startDate) : null;

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          📅 Dars Jadvali Tizimi
        </h1>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">📆 Boshlanish sanasi:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border rounded px-4 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">📍 Dars kunlari:</label>
          <div className="grid grid-cols-4 gap-2">
            {["1", "2", "3", "4", "5", "6", "7"].map((d) => (
              <label key={d} className="flex items-center space-x-1">
                <input
                  type="checkbox"
                  value={d}
                  checked={selectedDays.includes(d)}
                  onChange={() => handleCheckboxChange(d)}
                />
                <span>
                  {["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"][parseInt(d) - 1]}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">⏳ Davomiyligi (oy):</label>
          <input
            type="number"
            min={1}
            value={months}
            onChange={(e) =>
              setMonths(isNaN(parseInt(e.target.value)) ? 1 : parseInt(e.target.value))
            }
            className="w-full border rounded px-4 py-2"
          />
        </div>

        <button
          onClick={generateAttendance}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          🛠 Jadvalni Yaratish
        </button>

        {attendance.length > 0 && start && (
          <div className="mt-8 space-y-10">
            {Array.from({ length: months }).map((_, i) => {
              const year = new Date(start).getFullYear() + Math.floor((start.getMonth() + i) / 12);
              const month = (start.getMonth() + i) % 12;
              const key = `${year}-${month}`;

              return (
                <div key={key}>
                  <h2 className="text-xl font-semibold mb-2 text-center">
                    {year} yil, {month + 1} - oy
                  </h2>
                  <Calendar schedule={groupedByMonth[key] || []} year={year} month={month} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
