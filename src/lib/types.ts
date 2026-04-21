export interface TopicMeta {
  slug: string;
  title: string;
  domain: string;
  tags: string[];
  status: 'draft' | 'reviewed' | 'validated';
  connections: string[];
  created: string;
  updated: string;
  sources: string[];
}

export interface TopicProgress {
  mastery: number;
  dueCards: number;
  lastStudied: string | null;
  flashcardCount: number;
}
