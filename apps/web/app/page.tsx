import Link from 'next/link';

const articles = [
  { slug: 'market-update', title: 'تحديث الأسواق العالمية', excerpt: 'تحليل لأبرز التحركات الاقتصادية.' },
  { slug: 'ai-policy', title: 'سياسات الذكاء الاصطناعي', excerpt: 'نظرة على التشريعات الجديدة.' },
  { slug: 'sports-final', title: 'نهائي البطولة', excerpt: 'ملخص المواجهة الأهم هذا الأسبوع.' },
];

export default function HomePage() {
  return (
    <main className="container grid" style={{ gridTemplateColumns: '2fr 1fr', marginTop: '1rem' }}>
      <section className="grid">
        <article className="hero">
          <h1>خبر رئيسي: منصة NewsHub تدخل مرحلة الإطلاق</h1>
          <p>تجربة قراءة سريعة، واجهة حديثة، ونشر آلي مدعوم بالذكاء الاصطناعي.</p>
        </article>
        <div className="grid cards">
          {articles.map((a) => (
            <Link key={a.slug} href={`/article/${a.slug}`} className="card">
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <aside className="sidebar">
        <h3>الأكثر قراءة</h3>
        <ul>
          <li>تحليل اقتصادي يومي</li>
          <li>تغطية رياضية مباشرة</li>
          <li>أخبار التقنية الآن</li>
        </ul>
      </aside>
    </main>
  );
}
