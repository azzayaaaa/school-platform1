const BAR_COLORS = ['#1d4ed8', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0284c7'];

export default function GradeBarChart({ data, title }) {
  const max = 100;
  const chartH = 160;
  const barW = 36;
  const gap = 14;
  const totalW = data.length * (barW + gap) - gap + 60;

  return (
    <div className="card">
      {title && <h3 className="text-sm font-bold mb-4" style={{ color: '#0f172a' }}>{title}</h3>}
      <div style={{ overflowX: 'auto' }}>
        <svg width={totalW} height={chartH + 60} style={{ display: 'block', minWidth: '100%' }}>
          {/* Y gridlines */}
          {[0, 25, 50, 75, 100].map(v => {
            const y = chartH - (v / max) * chartH;
            return (
              <g key={v}>
                <line x1={30} y1={y} x2={totalW} y2={y}
                      stroke={v === 0 ? '#cbd5e1' : '#f1f5f9'} strokeWidth={v === 0 ? 1.5 : 1} />
                <text x={24} y={y + 4} fontSize={9} fill="#94a3b8" textAnchor="end">{v}</text>
              </g>
            );
          })}

          {data.map((d, i) => {
            const x = 36 + i * (barW + gap);
            const barH = (d.avg / max) * chartH;
            const y = chartH - barH;
            const color = BAR_COLORS[i % BAR_COLORS.length];
            const shortName = d.name.length > 6 ? d.name.slice(0, 5) + '…' : d.name;

            return (
              <g key={d.name}>
                {/* Background bar */}
                <rect x={x} y={0} width={barW} height={chartH} rx={4} fill="#f8fafc" />
                {/* Value bar */}
                <rect x={x} y={y} width={barW} height={barH} rx={4} fill={color} opacity={0.85}>
                  <animate attributeName="height" from="0" to={barH} dur="0.6s" fill="freeze"
                           calcMode="spline" keySplines="0.34 1.56 0.64 1" />
                  <animate attributeName="y" from={chartH} to={y} dur="0.6s" fill="freeze"
                           calcMode="spline" keySplines="0.34 1.56 0.64 1" />
                </rect>
                {/* Value label */}
                <text x={x + barW / 2} y={y - 5} fontSize={10} fontWeight="700" fill={color} textAnchor="middle">
                  {d.avg.toFixed(0)}
                </text>
                {/* Subject label */}
                <text x={x + barW / 2} y={chartH + 16} fontSize={9} fill="#64748b" textAnchor="middle"
                      style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
