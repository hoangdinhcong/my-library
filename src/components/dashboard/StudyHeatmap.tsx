interface StudyHeatmapProps {
  data?: { date: string; minutes: number }[];
}

export function StudyHeatmap({ data }: StudyHeatmapProps) {
  const loading = data === undefined;
  const today = new Date();
  const cells: { date: string; level: 'none' | 'partial' | 'active' }[] = [];

  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    if (loading) {
      cells.push({ date: dateStr, level: 'none' });
    } else {
      const entry = data.find(e => e.date === dateStr);
      const minutes = entry?.minutes ?? 0;
      const level: 'none' | 'partial' | 'active' =
        minutes === 0 ? 'none' : minutes < 20 ? 'partial' : 'active';
      cells.push({ date: dateStr, level });
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        marginBottom: '16px',
      }}
    >
      <div className="flex flex-wrap gap-[3px]">
        {cells.map(cell => (
          <div
            key={cell.date}
            title={cell.date}
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '3px',
              background: loading
                ? 'var(--bg-active)'
                : cell.level === 'active'
                ? 'var(--text-accent)'
                : cell.level === 'partial'
                ? 'rgba(232, 196, 104, 0.35)'
                : 'var(--bg-active)',
              boxShadow: !loading && cell.level === 'active' ? '0 0 6px var(--glow-amber)' : 'none',
              transition: '0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'default',
              ...(loading ? { animation: 'skeleton-pulse 1.5s ease-in-out infinite' } : {}),
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.4)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
            }}
          />
        ))}
      </div>
    </div>
  );
}
