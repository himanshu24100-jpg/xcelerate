interface ComplianceDonutProps {
  compliant: number;
  warning: number;
  violation: number;
}

export const ComplianceDonut = ({ compliant, warning, violation }: ComplianceDonutProps) => {
  const total = compliant + warning + violation;
  const complianceRate = Math.round((compliant / total) * 100);

  const size = 112;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    { value: compliant, color: "hsl(122, 46%, 33%)" },
    { value: warning, color: "hsl(43, 95%, 56%)" },
    { value: violation, color: "hsl(0, 68%, 47%)" },
  ];

  let cumulativeOffset = 0;

  return (
    <div className="flex items-center gap-5">
      {/* Donut */}
      <div className="relative flex-shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(220 14% 92%)"
            strokeWidth={strokeWidth}
          />
          {segments.map((segment, i) => {
            const segmentLength = (segment.value / total) * circumference;
            const offset = cumulativeOffset;
            cumulativeOffset += segmentLength;
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold tracking-tight text-card-foreground tabular-nums leading-none">
            {complianceRate}%
          </span>
          <span className="text-2xs text-muted-foreground font-medium mt-0.5">
            Compliant
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2.5 min-w-0">
        <LegendRow color="bg-status-compliant" label="Compliant" count={compliant} total={total} />
        <LegendRow color="bg-status-warning" label="Warning" count={warning} total={total} />
        <LegendRow color="bg-status-violation" label="Violation" count={violation} total={total} />
      </div>
    </div>
  );
};

const LegendRow = ({
  color,
  label,
  count,
  total,
}: {
  color: string;
  label: string;
  count: number;
  total: number;
}) => (
  <div className="flex items-center gap-2.5">
    <div className={`h-2 w-2 rounded-sm ${color} flex-shrink-0`} />
    <div className="flex items-baseline gap-1.5 min-w-0">
      <span className="text-sm font-bold tabular-nums text-card-foreground leading-none">{count}</span>
      <span className="text-2xs text-muted-foreground leading-none">{label}</span>
    </div>
    <div className="h-1 w-14 rounded-full bg-secondary overflow-hidden flex-shrink-0 ml-auto">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${(count / total) * 100}%` }}
      />
    </div>
  </div>
);