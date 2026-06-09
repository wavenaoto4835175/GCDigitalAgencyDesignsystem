// FilterBar.jsx — デジタル庁 Dashboard Filter Bar
window.FilterBar = function({ period, onPeriodChange, title = 'マイナンバーカード交付状況' }) {
  const periods = ['全期間', '2024年度', '2023年度', '2022年度'];
  return (
    <div style={filterStyles.root}>
      <div style={filterStyles.titleArea}>
        <h1 style={filterStyles.title}>{title}</h1>
        <div style={filterStyles.updated}>最終更新：2026年3月31日</div>
      </div>
      <div style={filterStyles.controls}>
        <div style={filterStyles.chipGroup}>
          {periods.map(p => (
            <button key={p}
              onClick={() => onPeriodChange && onPeriodChange(p)}
              style={{ ...filterStyles.chip, ...(period === p ? filterStyles.chipActive : {}) }}
            >{p}</button>
          ))}
        </div>
        <button style={filterStyles.exportBtn}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{marginRight:5}}>
            <path d="M7 2v7M4 7l3 3 3-3M2 11h10" stroke="#0B7A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          データ出力
        </button>
      </div>
    </div>
  );
};

const filterStyles = {
  root: {
    background: '#fff',
    borderBottom: '1px solid #E0E0E4',
    padding: '14px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 16,
    flexWrap: 'wrap',
  },
  titleArea: {},
  title: {
    fontSize: 18,
    fontWeight: 700,
    margin: 0,
    color: '#000',
    lineHeight: 1.3,
  },
  updated: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  chipGroup: {
    display: 'flex',
    gap: 4,
  },
  chip: {
    fontFamily: "'Noto Sans JP', sans-serif",
    fontSize: 12,
    padding: '5px 12px',
    borderRadius: 9999,
    border: '1px solid #CCCCCC',
    background: '#fff',
    color: '#333',
    cursor: 'pointer',
    transition: 'all 150ms',
    whiteSpace: 'nowrap',
  },
  chipActive: {
    background: '#0B7A34',
    color: '#fff',
    borderColor: '#0B7A34',
    fontWeight: 700,
  },
  exportBtn: {
    fontFamily: "'Noto Sans JP', sans-serif",
    fontSize: 12,
    display: 'flex',
    alignItems: 'center',
    padding: '6px 12px',
    borderRadius: 8,
    border: '1.5px solid #0B7A34',
    background: 'transparent',
    color: '#0B7A34',
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'background 150ms',
    whiteSpace: 'nowrap',
  },
};
