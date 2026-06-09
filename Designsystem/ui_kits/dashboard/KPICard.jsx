// KPICard.jsx — デジタル庁 Dashboard KPI Card
window.KPICard = function({ label, value, unit = '', delta, deltaPositive, highlight = false, color = '#0B7A34' }) {
  const bg = highlight ? color : '#fff';
  const fg = highlight ? '#fff' : '#000';
  const labelColor = highlight ? 'rgba(255,255,255,0.75)' : '#626264';
  const deltaColor = highlight
    ? (deltaPositive ? '#99F2FF' : 'rgba(255,255,255,0.7)')
    : (deltaPositive ? '#197A4B' : '#626264');

  return (
    <div style={{ ...kpiStyles.card, background: bg, borderColor: highlight ? 'transparent' : '#E0E0E4' }}>
      <div style={{ ...kpiStyles.label, color: labelColor }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <div style={{ ...kpiStyles.value, color: fg }}>{value}</div>
        {unit && <div style={{ ...kpiStyles.unit, color: highlight ? 'rgba(255,255,255,0.8)' : '#626264' }}>{unit}</div>}
      </div>
      {delta && (
        <div style={{ ...kpiStyles.delta, color: deltaColor }}>
          {deltaPositive ? '▲' : '▼'} {delta}
        </div>
      )}
    </div>
  );
};

const kpiStyles = {
  card: {
    borderRadius: 8,
    border: '1px solid #E0E0E4',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  label: {
    fontSize: 12,
    color: '#626264',
    lineHeight: 1.4,
  },
  value: {
    fontFamily: "'Noto Sans Mono', monospace",
    fontSize: 28,
    fontWeight: 700,
    lineHeight: 1.1,
    color: '#000',
  },
  unit: {
    fontSize: 14,
    color: '#626264',
    fontWeight: 400,
  },
  delta: {
    fontSize: 12,
    fontWeight: 500,
    marginTop: 2,
  },
};
