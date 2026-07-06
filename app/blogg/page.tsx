import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artiklar om AI-telefonsvarare, missade samtal och AI-regler',
  description:
    'Guider och artiklar om AI-telefonsvarare för svenska företag: kostnader, EU:s AI-regler, missade samtal och hur hantverkare och fastighetsbolag använder AI i telefonen.',
  alternates: { canonical: 'https://alltid.ai/blogg' },
}

const posts = [
  {
    slug: 'eu-ai-act-ai-telefonsvarare',
    title: 'Nya EU-regler för AI-telefoni från 2 augusti 2026: det här gäller',
    excerpt:
      'EU:s AI-förordning ställer nya krav på alla företag som använder AI i telefon. Genomgång av artikel 50, böterna och hur du blir compliant i tid.',
    date: '3 juli 2026',
    readTime: '7 min',
    category: 'Regler & AI Act',
  },
  {
    slug: 'vad-kostar-ai-telefonsvarare',
    title: 'Vad kostar en AI-telefonsvarare? Priser och jämförelse 2026',
    excerpt:
      'En ärlig genomgång av vad en AI-telefonsvarare kostar jämfört med svarsservice, receptionist och missade samtal.',
    date: '3 juli 2026',
    readTime: '6 min',
    category: 'Guide',
  },
  {
    slug: 'missade-samtal-hantverkare',
    title: 'Så mycket kostar missade samtal en hantverkare varje år',
    excerpt:
      'Vad ett enda missat samtal faktiskt kostar i förlorad intäkt, och varför svenska hantverkare förlorar stora belopp varje år utan att veta om det.',
    date: '10 juni 2026',
    readTime: '6 min',
    category: 'Hantverkare',
  },
  {
    slug: 'ai-receptionist-fastighetsbolag',
    title: 'Varför fastighetsbolag byter jourtelefon mot AI 2026',
    excerpt:
      'Jourkostnaderna för fastighetsförvaltning har ökat kraftigt. Därför väljer fler fastighetsbolag AI-receptionist istället för traditionell jour.',
    date: '22 maj 2026',
    readTime: '5 min',
    category: 'Fastighet',
  },
  {
    slug: 'aldrig-missa-kundsamtal',
    title: 'Sju tecken på att din verksamhet behöver en AI-receptionist',
    excerpt:
      'Hur vet du om det är läge? Här är de sju vanligaste signalerna vi ser hos hantverkare och servicebolag innan de tar steget.',
    date: '30 april 2026',
    readTime: '4 min',
    category: 'Guide',
  },
]

export default function Blogg() {
  return (
    <main>
      <nav className="nav">
        <a href="/" className="nav-logo">
          Alltid <span>Svar</span>
        </a>
        <div className="nav-links">
          <a href="/#branscher">Branscher</a>
          <a href="/#sa-fungerar">Så fungerar det</a>
          <a href="/#om-oss">Om oss</a>
          <a href="/#faq">Vanliga frågor</a>
          <a href="/blogg">Artiklar</a>
        </div>
        <a href="/#kontakt" className="btn btn-ink">
          Boka demo
        </a>
      </nav>

      <section className="section" style={{ paddingTop: 144 }}>
        <div className="section-head">
          <p className="eyebrow">ARTIKLAR</p>
          <h2>Guider om AI-telefonsvarare för svenska företag</h2>
          <p className="section-intro">
            Kostnader, regler, räkneexempel och praktiska guider för dig som driver hantverks-,
            fastighets- eller serviceverksamhet.
          </p>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <a key={post.slug} href={`/blogg/${post.slug}`} className="post-card">
              <span className="tag">{post.category}</span>
              <h3>{post.title}</h3>
              <p className="excerpt">{post.excerpt}</p>
              <p className="read">
                {post.date} · {post.readTime} läsning
              </p>
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Alltid Svar · alltid.ai</p>
        <p>david@alltid.ai</p>
      </footer>
    </main>
  )
}
