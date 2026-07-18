export interface BarDatum {
  label: string;
  value: number;
}

export function MiniBarChart({ data, height = 120 }: { data: BarDatum[]; height?: number }) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <div
            className="w-full rounded-sm bg-accent/80 transition-[height] duration-slow ease-standard"
            style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value > 0 ? 3 : 0 }}
          />
          <span className="text-metadata text-[9px]">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
