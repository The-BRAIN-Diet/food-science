type Point = readonly [x: number, y: number, upper?: number, lower?: number];
type Tick = readonly [position: number, label: string | number];

export type LessonLineChartProps = {
  description: string;
  xAxisLabel: string;
  yAxisLabel: string;
  xTicks: readonly Tick[];
  yTicks: readonly Tick[];
  series: readonly {label: string; points: readonly Point[]}[];
};

export default function LessonLineChart({
  description, xAxisLabel, yAxisLabel, xTicks, yTicks, series,
}: LessonLineChartProps) {
  return (
    <svg className="scientific-lesson-line-chart" viewBox="0 30 900 559" role="img" aria-label={description}>
      {yTicks.map(([y, value]) => (
        <g key={y}>
          <path d={`M109 ${y}H878`} className="scientific-lesson-chart-gridline" />
          <text x="95" y={y + 9} textAnchor="end">{value}</text>
        </g>
      ))}
      {xTicks.map(([x, value]) => (
        <text key={x} x={x} y="473" textAnchor="middle">{value}</text>
      ))}
      <text x="493" y="513" textAnchor="middle">{xAxisLabel}</text>
      <text transform="translate(33 255) rotate(-90)" textAnchor="middle">{yAxisLabel}</text>
      {series.map(({label, points}, index) => (
        <g key={label} data-series={index % 2}>
          <polyline points={points.map(([x, y]) => `${x},${y}`).join(' ')} />
          {points.map(([x, y, upper, lower]) => (
            <g key={x}>
              {upper !== undefined && lower !== undefined && (
                <path className="scientific-lesson-chart-error" d={`M${x - 7} ${upper}h14 M${x} ${upper}V${lower} M${x - 7} ${lower}h14`} />
              )}
              {index % 2 ? <rect x={x - 6} y={y - 6} width="12" height="12" /> : <circle cx={x} cy={y} r="7" />}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
