/* @ds-bundle: {"format":3,"namespace":"DesignSystem_714190","components":[],"sourceHashes":{"ui_kits/dashboard/Chart.jsx":"5b47ea77117e","ui_kits/dashboard/FilterBar.jsx":"02b28b9eb3e8","ui_kits/dashboard/Header.jsx":"99d3409290df","ui_kits/dashboard/KPICard.jsx":"2fb985231c50"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_714190 = window.DesignSystem_714190 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/dashboard/Chart.jsx
try { (() => {
// Chart.jsx — デジタル庁 Dashboard Chart Components
window.BarChart = function ({
  data,
  color = '#0B7A34',
  height = 120,
  yLabel = ''
}) {
  const max = Math.max(...data.map(d => d.value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%'
    }
  }, yLabel && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#999',
      marginBottom: 4
    }
  }, yLabel), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 3,
      height,
      borderBottom: '1px solid #E0E0E4',
      paddingBottom: 0
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: '#626264',
      fontFamily: 'Noto Sans Mono, monospace',
      whiteSpace: 'nowrap'
    }
  }, d.value >= 1000 ? (d.value / 10000).toFixed(0) + '万' : d.value), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: `${d.value / max * (height - 20)}px`,
      background: d.highlight ? '#FFC700' : color,
      borderRadius: '3px 3px 0 0',
      minHeight: 3,
      transition: 'height 300ms ease'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 4
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      fontSize: 9,
      color: '#999',
      textAlign: 'center',
      overflow: 'hidden',
      whiteSpace: 'nowrap'
    }
  }, d.label))));
};
window.LineChart = function ({
  series,
  height = 120,
  colors = ['#0B7A34', '#FFC700']
}) {
  const allVals = series.flatMap(s => s.data.map(d => d.value));
  const max = Math.max(...allVals);
  const min = Math.min(...allVals);
  const range = max - min || 1;
  const labels = series[0]?.data.map(d => d.label) || [];
  const W = 300,
    H = height - 20;
  const points = data => data.map((d, i) => {
    const x = i / (data.length - 1) * W;
    const y = H - (d.value - min) / range * H;
    return `${x},${y}`;
  }).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H + 4}`,
    style: {
      width: '100%',
      height,
      overflow: 'visible'
    }
  }, series.map((s, si) => /*#__PURE__*/React.createElement("polyline", {
    key: si,
    points: points(s.data),
    fill: "none",
    stroke: colors[si % colors.length],
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  })), series.map((s, si) => s.data.map((d, i) => {
    const x = i / (s.data.length - 1) * W;
    const y = H - (d.value - min) / range * H;
    return /*#__PURE__*/React.createElement("circle", {
      key: `${si}-${i}`,
      cx: x,
      cy: y,
      r: "3",
      fill: colors[si % colors.length]
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 2
    }
  }, labels.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      fontSize: 9,
      color: '#999',
      textAlign: 'center',
      overflow: 'hidden',
      whiteSpace: 'nowrap'
    }
  }, l))), series.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 6
    }
  }, series.map((s, si) => /*#__PURE__*/React.createElement("div", {
    key: si,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 10,
      color: '#626264'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 16,
      height: 2,
      background: colors[si % colors.length],
      borderRadius: 2
    }
  }), s.name))));
};
window.DonutChart = function ({
  segments,
  size = 80
}) {
  const total = segments.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 28,
    cx = 40,
    cy = 40,
    circumference = 2 * Math.PI * r;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 80 80"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: r,
    fill: "none",
    stroke: "#F1F1F4",
    strokeWidth: "12"
  }), segments.map((s, i) => {
    const dash = s.value / total * circumference;
    const gap = circumference - dash;
    const el = /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: cx,
      cy: cy,
      r: r,
      fill: "none",
      stroke: s.color,
      strokeWidth: "12",
      strokeDasharray: `${dash} ${gap}`,
      strokeDashoffset: -offset * circumference / total * 1 + circumference * 0.25,
      style: {
        transform: `rotate(-90deg)`,
        transformOrigin: '40px 40px'
      }
    });
    offset += s.value;
    return el;
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, segments.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      color: '#333'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 2,
      background: s.color,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", null, s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Noto Sans Mono, monospace',
      fontWeight: 700,
      marginLeft: 4
    }
  }, (s.value / total * 100).toFixed(1), "%")))));
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/Chart.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/FilterBar.jsx
try { (() => {
// FilterBar.jsx — デジタル庁 Dashboard Filter Bar
window.FilterBar = function ({
  period,
  onPeriodChange,
  title = 'マイナンバーカード交付状況'
}) {
  const periods = ['全期間', '2024年度', '2023年度', '2022年度'];
  return /*#__PURE__*/React.createElement("div", {
    style: filterStyles.root
  }, /*#__PURE__*/React.createElement("div", {
    style: filterStyles.titleArea
  }, /*#__PURE__*/React.createElement("h1", {
    style: filterStyles.title
  }, title), /*#__PURE__*/React.createElement("div", {
    style: filterStyles.updated
  }, "\u6700\u7D42\u66F4\u65B0\uFF1A2026\u5E743\u670831\u65E5")), /*#__PURE__*/React.createElement("div", {
    style: filterStyles.controls
  }, /*#__PURE__*/React.createElement("div", {
    style: filterStyles.chipGroup
  }, periods.map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => onPeriodChange && onPeriodChange(p),
    style: {
      ...filterStyles.chip,
      ...(period === p ? filterStyles.chipActive : {})
    }
  }, p))), /*#__PURE__*/React.createElement("button", {
    style: filterStyles.exportBtn
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    style: {
      marginRight: 5
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 2v7M4 7l3 3 3-3M2 11h10",
    stroke: "#0B7A34",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "\u30C7\u30FC\u30BF\u51FA\u529B")));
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
    flexWrap: 'wrap'
  },
  titleArea: {},
  title: {
    fontSize: 18,
    fontWeight: 700,
    margin: 0,
    color: '#000',
    lineHeight: 1.3
  },
  updated: {
    fontSize: 11,
    color: '#999',
    marginTop: 2
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: 10
  },
  chipGroup: {
    display: 'flex',
    gap: 4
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
    whiteSpace: 'nowrap'
  },
  chipActive: {
    background: '#0B7A34',
    color: '#fff',
    borderColor: '#0B7A34',
    fontWeight: 700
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
    whiteSpace: 'nowrap'
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/FilterBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/Header.jsx
try { (() => {
// Header.jsx — デジタル庁 Dashboard Header
window.DashboardHeader = function ({
  activeNav = 'dashboard'
}) {
  const navItems = [{
    id: 'dashboard',
    label: 'ダッシュボード'
  }, {
    id: 'data',
    label: 'データ一覧'
  }, {
    id: 'reports',
    label: 'レポート'
  }, {
    id: 'settings',
    label: '設定'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: headerStyles.root
  }, /*#__PURE__*/React.createElement("div", {
    style: headerStyles.logo
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      marginRight: 8
    }
  }, /*#__PURE__*/React.createElement("rect", {
    width: "20",
    height: "20",
    rx: "4",
    fill: "#0B7A34"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 10h12M10 4l6 6-6 6",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "\u30C7\u30B8\u30BF\u30EB\u5E81"), /*#__PURE__*/React.createElement("nav", {
    style: headerStyles.nav
  }, navItems.map(item => /*#__PURE__*/React.createElement("a", {
    key: item.id,
    href: "#",
    style: {
      ...headerStyles.navLink,
      ...(activeNav === item.id ? headerStyles.navLinkActive : {})
    }
  }, item.label))), /*#__PURE__*/React.createElement("div", {
    style: headerStyles.right
  }, /*#__PURE__*/React.createElement("div", {
    style: headerStyles.avatar
  }, "\u5C71")));
};
const headerStyles = {
  root: {
    background: '#fff',
    borderBottom: '1px solid #E0E0E4',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    height: 52,
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0
  },
  logo: {
    fontSize: 15,
    fontWeight: 700,
    color: '#000',
    marginRight: 32,
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap'
  },
  nav: {
    display: 'flex',
    gap: 0,
    alignItems: 'stretch',
    height: 52
  },
  navLink: {
    fontSize: 13,
    color: '#333',
    padding: '0 14px',
    height: 52,
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    borderBottom: '3px solid transparent',
    transition: 'all 150ms',
    whiteSpace: 'nowrap'
  },
  navLinkActive: {
    color: '#0B7A34',
    borderBottomColor: '#0B7A34',
    fontWeight: 700
  },
  right: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: 8
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: '50%',
    background: '#C2ECD0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 700,
    color: '#0B7A34'
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/KPICard.jsx
try { (() => {
// KPICard.jsx — デジタル庁 Dashboard KPI Card
window.KPICard = function ({
  label,
  value,
  unit = '',
  delta,
  deltaPositive,
  highlight = false,
  color = '#0B7A34'
}) {
  const bg = highlight ? color : '#fff';
  const fg = highlight ? '#fff' : '#000';
  const labelColor = highlight ? 'rgba(255,255,255,0.75)' : '#626264';
  const deltaColor = highlight ? deltaPositive ? '#99F2FF' : 'rgba(255,255,255,0.7)' : deltaPositive ? '#197A4B' : '#626264';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...kpiStyles.card,
      background: bg,
      borderColor: highlight ? 'transparent' : '#E0E0E4'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kpiStyles.label,
      color: labelColor
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kpiStyles.value,
      color: fg
    }
  }, value), unit && /*#__PURE__*/React.createElement("div", {
    style: {
      ...kpiStyles.unit,
      color: highlight ? 'rgba(255,255,255,0.8)' : '#626264'
    }
  }, unit)), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      ...kpiStyles.delta,
      color: deltaColor
    }
  }, deltaPositive ? '▲' : '▼', " ", delta));
};
const kpiStyles = {
  card: {
    borderRadius: 8,
    border: '1px solid #E0E0E4',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  label: {
    fontSize: 12,
    color: '#626264',
    lineHeight: 1.4
  },
  value: {
    fontFamily: "'Noto Sans Mono', monospace",
    fontSize: 28,
    fontWeight: 700,
    lineHeight: 1.1,
    color: '#000'
  },
  unit: {
    fontSize: 14,
    color: '#626264',
    fontWeight: 400
  },
  delta: {
    fontSize: 12,
    fontWeight: 500,
    marginTop: 2
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/KPICard.jsx", error: String((e && e.message) || e) }); }

})();
