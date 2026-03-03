import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'NewsHub',
  description: 'Modern Arabic News Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header className="header">
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link href="/"><strong>NewsHub</strong></Link>
            <nav style={{ display: 'flex', gap: 12 }}>
              {['سياسة', 'اقتصاد', 'رياضة', 'تقنية', 'فن'].map((c) => <Link key={c} href={`/category/${c}`}>{c}</Link>)}
              <Link href="/admin">Admin</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
