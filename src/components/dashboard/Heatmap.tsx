"use client";

interface HeatmapData {
  date: string;   // YYYY-MM-DD
  count: number;  // study duration in minutes
}

interface HeatmapProps {
  data: HeatmapData[];
  year?: number;
}

export function Heatmap({ data, year = new Date().getFullYear() }: HeatmapProps) {
  const dataMap = new Map(data.map((d) => [d.date, d.count]));

  // Generate all dates for the year
  const weeks: string[][] = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);

  // Start from the Monday of the first week
  const dayOfWeek = startDate.getDay();
  const firstMonday = new Date(startDate);
  firstMonday.setDate(firstMonday.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  let currentDate = new Date(firstMonday);
  let currentWeek: string[] = [];

  while (currentDate <= endDate) {
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    const dateStr = currentDate.toISOString().split("T")[0];
    currentWeek.push(dateStr);
    currentDate = new Date(currentDate);
    currentDate.setDate(currentDate.getDate() + 1);
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const getIntensity = (count: number): string => {
    if (count === 0) return "bg-gray-100";
    if (count < 15) return "bg-emerald-200";
    if (count < 30) return "bg-emerald-300";
    if (count < 60) return "bg-emerald-400";
    return "bg-emerald-600";
  };

  const getTitle = (date: string, count: number): string => {
    if (count === 0) return `${date}: 未学习`;
    return `${date}: ${count} 分钟`;
  };

  // Month labels
  const months = ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];
  const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-0.5">
        {/* Day labels */}
        <div className="mr-2 flex flex-col gap-0.5 pt-5">
          {dayLabels.map((label, i) => (
            <div key={i} className="h-3.5 text-[10px] text-text-muted leading-3">
              {label}
            </div>
          ))}
        </div>

        <div>
          {/* Month labels */}
          <div className="mb-1 flex text-[10px] text-gray-400">
            {weeks.map((week, i) => {
              const firstDate = new Date(week[0]);
              const isFirstWeekOfMonth = firstDate.getDate() <= 7;
              if (isFirstWeekOfMonth) {
                return (
                  <div key={i} className="w-3.5 mr-0.5">
                    {months[firstDate.getMonth()]}
                  </div>
                );
              }
              return <div key={i} className="w-3.5 mr-0.5" />;
            })}
          </div>

          {/* Grid */}
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => (
              <div key={dayIdx} className="flex flex-col gap-0.5">
                {weeks.map((week, weekIdx) => {
                  const dateStr = week[dayIdx];
                  if (!dateStr) return <div key={weekIdx} className="h-3.5 w-3.5" />;
                  const count = dataMap.get(dateStr) || 0;
                  const isFuture = new Date(dateStr) > new Date();

                  return (
                    <div
                      key={weekIdx}
                      className={`h-3.5 w-3.5 rounded-sm ${
                        isFuture ? "bg-transparent" : getIntensity(count)
                      }`}
                      title={isFuture ? dateStr : getTitle(dateStr, count)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-gray-400">
        <span>少</span>
        <div className="h-3 w-3 rounded-sm bg-gray-100" />
        <div className="h-3 w-3 rounded-sm bg-emerald-200" />
        <div className="h-3 w-3 rounded-sm bg-emerald-300" />
        <div className="h-3 w-3 rounded-sm bg-emerald-400" />
        <div className="h-3 w-3 rounded-sm bg-emerald-600" />
        <span>多</span>
      </div>
    </div>
  );
}
