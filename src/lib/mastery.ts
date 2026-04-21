export type MasteryLevel = 'newcomer' | 'learning' | 'familiar' | 'proficient' | 'mastered';

const LEVELS: { min: number; level: MasteryLevel; color: string }[] = [
  { min: 90, level: 'mastered',   color: '#c4a0f5' },  // violet — prototype mastery-mastered
  { min: 70, level: 'proficient', color: '#6ecfb0' },  // teal — prototype mastery-proficient
  { min: 50, level: 'familiar',   color: '#e8c468' },  // amber — prototype mastery-familiar
  { min: 20, level: 'learning',   color: '#d97756' },  // warm orange — prototype mastery-learning
  { min: 0,  level: 'newcomer',   color: '#6b7280' },  // gray — prototype mastery-new
];

export function getMasteryLevel(value: number): MasteryLevel {
  for (const { min, level } of LEVELS) {
    if (value >= min) return level;
  }
  return 'newcomer';
}

export function getMasteryColor(value: number): string {
  for (const { min, color } of LEVELS) {
    if (value >= min) return color;
  }
  return '#6b7280';
}
