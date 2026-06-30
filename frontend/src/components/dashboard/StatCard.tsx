interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon: string;
  changeColor?: "green" | "blue" | "gray";
}

export default function StatCard({ label, value, change, icon, changeColor = "green" }: StatCardProps) {
  const changeColorMap = {
    green: "text-emerald-400 bg-emerald-400/10",
    blue: "text-blue-400 bg-blue-400/10",
    gray: "text-[#8B949E] bg-[#8B949E]/10",
  };

  return (
    <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="material-symbols-outlined text-[#4f46e5] text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          {icon}
        </span>
        {change && (
          <span className={`text-xs font-mono px-2 py-0.5 rounded-full font-semibold ${changeColorMap[changeColor]}`}>
            {change}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-[#8B949E] mb-1">{label}</p>
        <p className="text-[32px] font-bold text-white leading-tight" style={{ fontFamily: "Hanken Grotesk" }}>
          {value}
        </p>
      </div>
    </div>
  );
}
