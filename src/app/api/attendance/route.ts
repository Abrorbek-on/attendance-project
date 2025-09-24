import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { startDate, selectedDays, months } = body;

  if (!startDate || !selectedDays || !months) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  const attendance: string[] = [];
  const start = new Date(startDate);
  const end = new Date(start);
  end.setMonth(end.getMonth() + months);

  for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
    const day = date.getDay(); 
    const normDay = day === 0 ? 7 : day;

    if (selectedDays.includes(normDay.toString())) {
      attendance.push(new Date(date).toISOString());
    }
  }

  return NextResponse.json({ attendance });
}
