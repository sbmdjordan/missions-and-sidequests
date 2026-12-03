import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import type { Attribute } from '../types';

// Spider chart of the 8 attributes by level. Grows visibly as you level up.
export function RadarStats({ attributes }: { attributes: Attribute[] }) {
  const data = attributes.map((a) => ({
    attr: a.label,
    level: a.level,
  }));
  const max = Math.max(10, ...attributes.map((a) => a.level));

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="#1a1230" strokeOpacity={0.25} />
          <PolarAngleAxis
            dataKey="attr"
            tick={{ fill: '#1a1230', fontSize: 11, fontWeight: 800 }}
          />
          <PolarRadiusAxis domain={[0, max]} tick={false} axisLine={false} />
          <Radar
            dataKey="level"
            stroke="#e0941a"
            strokeWidth={3}
            fill="#ffcc33"
            fillOpacity={0.55}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
