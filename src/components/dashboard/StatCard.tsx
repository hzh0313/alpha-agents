interface StatCardProps {
  label: string;
  value: string | number;
  icon?: string;
  color?: string;
}

export function StatCard({ label, value, icon, color = "text-emerald-600" }: StatCardProps) {
  return (
    <div className="rounded-xl bg-surface border border-border p-5 shadow-sm">
      <div className="flex items-center gap-2">
        {icon && <span className="text-xl">{icon}</span>}
        <span className="text-sm text-gray-500">{label}</span>
      </div>
      <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
