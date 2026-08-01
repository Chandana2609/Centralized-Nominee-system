interface BarChartProps {
  data: { week: string; value: number }[];
}

export default function BarChart({ data }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <>
    <p className="text-white">{JSON.stringify(data)}</p>
    <div className="flex items-end gap-4 h-48 pt-4">
      {data.map((d) => (
        <div key={d.week} className="flex flex-col items-center gap-2 flex-1">
          <div
            className="w-full bg-primary/70 hover:bg-primary transition-colors rounded-t-lg"
            style={{ height: `${(d.value / max) * 100}%` }}
          />
          <span className="text-[11px] font-mono text-[#8B949E] uppercase">{d.week}</span>
        </div>
      ))}
    </div>
    </>
  );
}
