import { useEffect, useState } from 'react';
import { StatsRow } from './StatsRow';
import { StudyHeatmap } from './StudyHeatmap';
import { DomainMastery } from './DomainMastery';
import { RecentActivity } from './RecentActivity';

interface DashboardData {
  dueCount: number;
  totalCards: number;
  streak: number;
  recentTopics: { slug: string; title: string; domain: string; mastery: number; dueCards: number }[];
  heatmapData: { date: string; minutes: number }[];
}

interface StatsContentProps {
  topicCount: number;
}

export function StatsContent({ topicCount }: StatsContentProps) {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(setData)
      .catch(() => setData({ dueCount: 0, totalCards: 0, streak: 0, recentTopics: [], heatmapData: [] }));
  }, []);

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <StatsRow
          topicCount={topicCount}
          dueCount={data?.dueCount}
          streak={data?.streak}
          connectionsCount={data?.totalCards}
        />
      </div>
      <div style={{ marginBottom: 24 }}>
        <StudyHeatmap data={data?.heatmapData} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <DomainMastery />
        <RecentActivity />
      </div>
    </>
  );
}
