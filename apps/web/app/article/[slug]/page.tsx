export default function ArticlePage({ params }: { params: { slug: string } }) {
  return (
    <main className="container" style={{ marginTop: '1rem' }}>
      <article className="card">
        <h1>{params.slug.replace(/-/g, ' ')}</h1>
        <p>بواسطة فريق التحرير • {new Date().toLocaleDateString('ar-EG')} • 6 دقائق قراءة</p>
        <h2>مقدمة</h2>
        <p>هذه صفحة مقال متوافقة مع SEO ويمكن ربطها لاحقًا ببيانات API + JSON-LD.</p>
        <h2>تفاصيل</h2>
        <p>تسلسل محتوى H2/H3، ومربع مقالات ذات صلة، وأزرار مشاركة اجتماعية.</p>
      </article>
    </main>
  );
}
