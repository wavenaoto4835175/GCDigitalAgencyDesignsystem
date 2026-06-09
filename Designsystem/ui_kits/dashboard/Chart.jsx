// Chart.jsx — デジタル庁 Dashboard Chart Components
window.BarChart = function({ data, color = '#0B7A34', height = 120, yLabel = '' }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div style={{ width: '100%' }}>
      {yLabel && <div style={{ fontSize: 10, color: '#999', marginBottom: 4 }}>{yLabel}</div>}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height, borderBottom: '1px solid #E0E0E4', paddingBottom: 0 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 2 }}>
            <div style={{
              fontSize: 9, color: '#626264', fontFamily: 'Noto Sans Mono, monospace',
              whiteSpace: 'nowrap',
            }}>{d.value >= 1000 ? (d.value/10000).toFixed(0)+'万' : d.value}</div>
            <div style={{
              width: '100%',
              height: `${(d.value / max) * (height - 20)}px`,
              background: d.highlight ? '#FFC700' : color,
              borderRadius: '3px 3px 0 0',
              minHeight: 3,
              transition: 'height 300ms ease',
            }}/>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 3, marginTop: 4 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, fontSize: 9, color: '#999', textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap' }}>{d.label}</div>
        ))}
      </div>
    </div>
  );
};

window.LineChart = function({ series, height = 120, colors = ['#0B7A34', '#FFC700'] }) {
  const allVals = series.flatMap(s => s.data.map(d => d.value));
  const max = Math.max(...allVals);
  const min = Math.min(...allVals);
  const range = max - min || 1;
  const labels = series[0]?.data.map(d => d.label) || [];
  const W = 300, H = height - 20;

  const points = (data) => data.map((d, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((d.value - min) / range) * H;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${W} ${H + 4}`} style={{ width: '100%', height, overflow: 'visible' }}>
        {series.map((s, si) => (
          <polyline key={si}
            points={points(s.data)}
            fill="none"
            stroke={colors[si % colors.length]}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {series.map((s, si) =>
          s.data.map((d, i) => {
            const x = (i / (s.data.length - 1)) * W;
            const y = H - ((d.value - min) / range) * H;
            return <circle key={`${si}-${i}`} cx={x} cy={y} r="3" fill={colors[si % colors.length]}/>;
          })
        )}
      </svg>
      <div style={{ display: 'flex', gap: 3, marginTop: 2 }}>
        {labels.map((l, i) => (
          <div key={i} style={{ flex: 1, fontSize: 9, color: '#999', textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap' }}>{l}</div>
        ))}
      </div>
      {series.length > 1 && (
        <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
          {series.map((s, si) => (
            <div key={si} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#626264' }}>
              <div style={{ width: 16, height: 2, background: colors[si % colors.length], borderRadius: 2 }}/>
              {s.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

window.DonutChart = function({ segments, size = 80 }) {
  const total = segments.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 28, cx = 40, cy = 40, circumference = 2 * Math.PI * r;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F1F4" strokeWidth="12"/>
        {segments.map((s, i) => {
          const dash = (s.value / total) * circumference;
          const gap = circumference - dash;
          const el = (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth="12"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset * circumference / total * 1 + circumference * 0.25}
              style={{ transform: `rotate(-90deg)`, transformOrigin: '40px 40px' }}
            />
          );
          offset += s.value;
          return el;
        })}
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {segments.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#333' }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }}/>
            <span>{s.label}</span>
            <span style={{ fontFamily: 'Noto Sans Mono, monospace', fontWeight: 700, marginLeft: 4 }}>
              {((s.value/total)*100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
