import Link from 'next/link';

const kpis = [
  ['عدد الأخبار', '1280'],
  ['زيارات اليوم', '24.2K'],
  ['الأقسام النشطة', '12'],
  ['منشورات السوشيال', '314'],
];

export default function AdminPage() {
  return (
    <main className="container" style={{ marginTop: '1rem' }}>
      <h1>لوحة التحكم</h1>
      <div className="grid cards">
        {kpis.map(([label, value]) => <div className="card" key={label}><small>{label}</small><h2>{value}</h2></div>)}
      </div>
      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>روابط الإدارة</h3>
        <ul>
          <li><Link href="/admin">Overview</Link></li>
          <li>Articles / Sources / AI Studio / Social Publisher / Users</li>
        </ul>
      </div>
    </main>
  );
}
