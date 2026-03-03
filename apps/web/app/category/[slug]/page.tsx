export default function CategoryPage({ params }: { params: { slug: string } }) {
  return (
    <main className="container" style={{ marginTop: '1rem' }}>
      <h1>قسم: {params.slug}</h1>
      <div className="grid cards">
        {[1,2,3,4].map((i) => <article key={i} className="card">مقال #{i}</article>)}
      </div>
    </main>
  );
}
