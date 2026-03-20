import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = '#1d4ed8', trend, trendValue }) {
  const lightColor = color + '18';

  return (
    <div className="card animate-slide-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#94a3b8' }}>{title}</p>
          <p className="text-3xl font-bold mb-1" style={{ color: '#0f172a' }}>{value}</p>
          {subtitle && <p className="text-xs" style={{ color: '#64748b' }}>{subtitle}</p>}
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
             style={{ background: lightColor }}>
          <Icon size={21} color={color} />
        </div>
      </div>
      {trendValue !== undefined && (
        <div className="flex items-center gap-1 mt-3 pt-3" style={{ borderTop: '1px solid #f1f5f9' }}>
          {trend === 'up'
            ? <TrendingUp size={14} color="#16a34a" />
            : <TrendingDown size={14} color="#dc2626" />}
          <span className="text-xs font-semibold" style={{ color: trend === 'up' ? '#16a34a' : '#dc2626' }}>
            {trendValue}
          </span>
          <span className="text-xs" style={{ color: '#94a3b8' }}>өмнөх сартай харьцуулахад</span>
        </div>
      )}
    </div>
  );
}
