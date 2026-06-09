// Header.jsx — デジタル庁 Dashboard Header
window.DashboardHeader = function({ activeNav = 'dashboard' }) {
  const navItems = [
    { id: 'dashboard', label: 'ダッシュボード' },
    { id: 'data',      label: 'データ一覧' },
    { id: 'reports',   label: 'レポート' },
    { id: 'settings',  label: '設定' },
  ];
  return (
    <header style={headerStyles.root}>
      <div style={headerStyles.logo}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{marginRight:8}}>
          <rect width="20" height="20" rx="4" fill="#0B7A34"/>
          <path d="M4 10h12M10 4l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        デジタル庁
      </div>
      <nav style={headerStyles.nav}>
        {navItems.map(item => (
          <a key={item.id} href="#" style={{
            ...headerStyles.navLink,
            ...(activeNav === item.id ? headerStyles.navLinkActive : {})
          }}>{item.label}</a>
        ))}
      </nav>
      <div style={headerStyles.right}>
        <div style={headerStyles.avatar}>山</div>
      </div>
    </header>
  );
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
    flexShrink: 0,
  },
  logo: {
    fontSize: 15,
    fontWeight: 700,
    color: '#000',
    marginRight: 32,
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
  },
  nav: { display: 'flex', gap: 0, alignItems: 'stretch', height: 52 },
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
    whiteSpace: 'nowrap',
  },
  navLinkActive: {
    color: '#0B7A34',
    borderBottomColor: '#0B7A34',
    fontWeight: 700,
  },
  right: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 },
  avatar: {
    width: 30, height: 30, borderRadius: '50%',
    background: '#C2ECD0', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    fontSize: 12, fontWeight: 700, color: '#0B7A34',
  },
};
