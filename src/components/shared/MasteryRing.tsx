import { getMasteryColor } from '@/lib/mastery';

interface MasteryRingProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const SIZES = { sm: 32, md: 48, lg: 64 };
const STROKE = { sm: 3, md: 4, lg: 5 };

export function MasteryRing({ value, size = 'md', showLabel = true }: MasteryRingProps) {
  const px = SIZES[size];
  const stroke = STROKE[size];
  const radius = (px - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = getMasteryColor(value);
  const isGlow = value >= 70;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: px, height: px }}
    >
      <svg width={px} height={px} className="-rotate-90">
        {/* Track */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-active)"
          strokeWidth={stroke}
        />
        {/* Fill */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            filter: isGlow ? `drop-shadow(0 0 4px ${color})` : undefined,
          }}
        />
      </svg>
      {showLabel && (
        <span
          className="absolute text-center"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: size === 'sm' ? 9 : size === 'md' ? 11 : 14,
            fontWeight: 600,
            color,
            lineHeight: 1,
          }}
        >
          {value}%
        </span>
      )}
    </div>
  );
}
