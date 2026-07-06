'use client'

import { useEffect } from 'react'
import MeetingPopup from '@/components/MeetingPopup'

const industries = [
  { icon: '🔧', name: 'VVS' },
  { icon: '⚡', name: 'Elektriker' },
  { icon: '🏗️', name: 'Byggbolag' },
  { icon: '🏠', name: 'Fastighetsbolag' },
  { icon: '🏢', name: 'BRF & förvaltning' },
  { icon: '✂️', name: 'Frisörer' },
  { icon: '🚗', name: 'Bilmekaniker' },
  { icon: '🪟', name: 'Glasmästare' },
  { icon: '🔒', name: 'Låssmed' },
  { icon: '🎨', name: 'Målare' },
  { icon: '🌳', name: 'Trädgårdsmästare' },
  { icon: '💆', name: 'Skönhetssalonger' },
  { icon: '🐾', name: 'Veterinärkliniker' },
  { icon: '🧹', name: 'Städfirmor' },
  { icon: '🔨', name: 'Snickare' },
  { icon: '🏡', name: 'Mäklare' },
]

const blogPosts = [
  {
    slug: 'eu-ai-act-ai-telefonsvarare',
    title: 'Nya EU-regler för AI-telefoni från 2 augusti 2026: det här gäller',
    excerpt:
      'EU:s AI-förordning ställer nya krav på alla företag som använder AI i telefon. Vi går igenom exakt vad artikel 50 innebär, vilka böter som gäller och hur du blir compliant i tid.',
    readTime: '7 min',
    category: 'Regler & AI Act',
  },
  {
    slug: 'vad-kostar-ai-telefonsvarare',
    title: 'Vad kostar en AI-telefonsvarare? Priser och jämförelse 2026',
    excerpt:
      'En ärlig genomgång av vad en AI-telefonsvarare kostar jämfört med svarsservice, receptionist och missade samtal. Med räkneexempel för hantverkare och servicebolag.',
    readTime: '6 min',
    category: 'Guide',
  },
  {
    slug: 'missade-samtal-hantverkare',
    title: 'Så mycket kostar missade samtal en hantverkare varje år',
    excerpt:
      'En genomgång av vad ett enda missat samtal faktiskt kostar i förlorad intäkt, och varför svenska hantverkare förlorar miljonbelopp varje år utan att veta om det.',
    readTime: '6 min',
    category: 'Hantverkare',
  },
]

const faqItems = [
  {
    q: 'Vad kostar en AI-telefonsvarare?',
    a: 'Kostnaden beror på samtalsvolym och vilka funktioner du behöver, till exempel tidsbokning, felanmälan eller kalenderkoppling. Ett vanligt riktmärke är att en AI-telefonsvarare kostar en bråkdel av en anställd receptionist eller en traditionell svarsservice. Boka en kostnadsfri demo så får du ett exakt pris för din verksamhet.',
  },
  {
    q: 'Låter AI-assistenten som en robot?',
    a: 'Nej. Alltid Svar använder moderna svenska AI-röster som talar naturligt, hanterar avbrott och följdfrågor, och anpassas efter din verksamhets ton. Du godkänner alltid rösten och manuset innan assistenten går live.',
  },
  {
    q: 'Hur snabbt kan vi komma igång?',
    a: 'De flesta verksamheter är live inom 48 timmar. Vi börjar med ett kort samtal om hur ni jobbar idag, konfigurerar assistenten efter er verksamhet och du godkänner allt innan den kopplas in.',
  },
  {
    q: 'Vad händer efter varje samtal?',
    a: 'Du får en sammanfattning direkt till mobilen eller mejlen efter varje samtal: vem som ringde, vad ärendet gällde och vad som bokades. Akuta ärenden kan flaggas separat så att du ser dem först.',
  },
  {
    q: 'Följer Alltid Svar EU:s nya AI-regler?',
    a: 'Ja. Från den 2 augusti 2026 kräver EU:s AI-förordning (artikel 50) att AI-system som ringer eller besvarar samtal tydligt informerar om att det är AI, med möjlighet att kopplas till en människa. Alltid Svar levereras med detta inbyggt från start, inklusive loggning.',
  },
  {
    q: 'Kan AI-assistenten boka tider i min kalender?',
    a: 'Ja. Assistenten kan kopplas till din kalender och boka tider direkt under samtalet, baserat på din faktiska tillgänglighet. Den kan även ta emot felanmälningar och skicka ärenden vidare till rätt person.',
  },
]

const calAttrs = {
  'data-cal-link': 'david-nuay-0jcatd/15min',
  'data-cal-namespace': '15min',
  'data-cal-config': '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}',
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <MeetingPopup />

      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          Alltid <span>Svar</span>
        </a>
        <div className="nav-links">
          <a href="#branscher">Branscher</a>
          <a href="#sa-fungerar">Så fungerar det</a>
          <a href="#om-oss">Om oss</a>
          <a href="#faq">Vanliga frågor</a>
          <a href="/blogg">Artiklar</a>
        </div>
        <button {...calAttrs} className="btn btn-ink">
          Boka demo
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div>
          <div className="badge animate-fade-up">
            <span className="badge-dot" />
            AI-TELEFONSVARARE FÖR HANTVERKARE & FASTIGHETSBOLAG
          </div>

          <h1 className="animate-fade-up delay-1">
            Telefonen ringer.
            <br />
            Du är uppe på taket.
            <br />
            <span className="signature-underline accent">Alltid Svar</span> svarar.
          </h1>

          <p className="hero-text animate-fade-up delay-2">
            Alltid Svar är en AI-telefonsvarare som besvarar varje kundsamtal på svenska, dygnet
            runt. Den bokar tider, tar emot felanmälningar och skickar en sammanfattning till din
            mobil på sekunder. Inga missade samtal. Inga förlorade jobb.
          </p>

          <div className="hero-ctas animate-fade-up delay-3">
            <button {...calAttrs} className="btn btn-clay">
              Boka 15 minuter med David →
            </button>
            <a href="#branscher" className="btn btn-outline">
              Se din bransch
            </a>
          </div>
        </div>

        <div className="demo-col animate-fade-up delay-4">
          {/* Plats för framtida ljudknapp: lägg komponenten här ovanför demo-kortet */}
          <div className="demo-card">
            <div className="demo-live">
              <span className="demo-live-dot" />
              <span className="demo-live-label">LIVE · JOHANSSONS VVS</span>
            </div>
            <p className="demo-line">
              <span className="who-customer">Kund:</span> Hej, jag har ett läckande rör, ganska
              akut.
            </p>
            <p className="demo-line">
              <span className="who-ai">Alltid Svar:</span> Jag förstår. Vad är adressen så bokar
              jag in ett akut besök idag?
            </p>
            <div className="demo-meta">
              <span className="demo-time">0:34</span>
              <span className="demo-status">✓ Bokad</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stats-inner">
          {[
            { n: '100%', l: 'av samtal besvaras, dag och natt' },
            { n: '5+ år', l: 'erfarenhet inom AI och bygg-tech' },
            { n: '2017', l: 'i SaaS-branschen sedan' },
          ].map((s) => (
            <div key={s.l} className="reveal">
              <div className="stat-n">{s.n}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BRANSCHER */}
      <section id="branscher" className="section">
        <div className="section-head reveal">
          <p className="eyebrow">01 · BRANSCHER</p>
          <h2>En AI-receptionist för hela servicebranschen.</h2>
          <p className="section-intro">
            Om dina kunder ringer och du inte alltid kan svara är det här byggt för dig. Vi
            levererar svarsservice med AI till alla dessa branscher, och fler.
          </p>
        </div>

        <div className="industries">
          {industries.map((ind) => (
            <div key={ind.name} className="ind-card reveal">
              <span className="ind-icon">{ind.icon}</span>
              <span>{ind.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SÅ FUNGERAR DET */}
      <section id="sa-fungerar" className="dark-section">
        <div className="dark-inner">
          <div className="section-head reveal">
            <p className="eyebrow">02 · SÅ FUNGERAR DET</p>
            <h2>Live på 48 timmar.</h2>
            <p className="section-intro">
              Du behöver inte förstå AI. Du behöver bara svara på några frågor om din verksamhet.
            </p>
          </div>

          <div className="steps">
            {[
              {
                n: '01',
                t: 'Vi pratar en gång',
                d: 'Ett 20-minuterssamtal med David. Vi går igenom hur ni jobbar idag och vad som faktiskt ska sägas i samtalen.',
              },
              {
                n: '02',
                t: 'Vi bygger din assistent',
                d: 'Vi konfigurerar röst, manus och bokningsflöde specifikt för din verksamhet. Du godkänner innan den går live.',
              },
              {
                n: '03',
                t: 'Den svarar, du jobbar',
                d: 'Från dag ett besvaras varje samtal. Du får en sammanfattning direkt på mobilen efter varje kund som ringer.',
              },
            ].map((s) => (
              <div key={s.n} className="reveal">
                <p className="step-n">{s.n}</p>
                <h3 className="step-t">{s.t}</h3>
                <p className="step-d">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OM OSS */}
      <section id="om-oss" className="section">
        <div className="about-grid">
          <div className="reveal">
            <p className="eyebrow">03 · VARFÖR OSS</p>
            <h2>Vi kommer från branschen, inte bara från tekniken.</h2>
            <div className="founder-card" style={{ marginTop: 24 }}>
              <div className="founder-head">
                <div className="founder-avatar">D</div>
                <div>
                  <p className="founder-name">David</p>
                  <p className="founder-title">Grundare, Alltid Svar</p>
                </div>
              </div>
              <p className="founder-bio">
                Innan Alltid Svar jobbade jag med SaaS-försäljning till svenska bolag sedan 2017,
                bland annat på Infobric, en av de största aktörerna inom digitala lösningar för
                byggbranschen. Jag har sålt till de största aktörerna i branschen och till
                ensamföretagare, och allt däremellan.
              </p>
            </div>
          </div>

          <div className="points reveal">
            {[
              {
                t: '5+ år med AI',
                d: 'Vi har djup erfarenhet av att bygga och implementera AI-lösningar som faktiskt fungerar i skarpt läge, inte bara i en demo.',
              },
              {
                t: 'Byggbranschen utifrån och in',
                d: 'Erfarenhet från Infobric och liknande aktörer betyder att vi förstår hur en hantverkare faktiskt jobbar, inte bara hur mjukvara fungerar.',
              },
              {
                t: 'Från enmansföretag till storbolag',
                d: 'Vi har sålt och levererat till några av branschens största aktörer, och till en ensam snickare som jobbar själv. Samma omsorg, oavsett storlek.',
              },
              {
                t: 'SaaS-erfarenhet sedan 2017',
                d: 'Nästan ett decennium i mjukvarubranschen betyder att vi vet hur man bygger något som faktiskt levererar, inte bara låter bra på en hemsida.',
              },
            ].map((item) => (
              <div key={item.t} className="point">
                <div className="point-dot" />
                <div>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="section-head reveal">
          <p className="eyebrow">04 · VANLIGA FRÅGOR</p>
          <h2>Vanliga frågor om AI-telefonsvarare</h2>
          <p className="section-intro">
            Det här är frågorna vi får oftast. Hittar du inte svaret? Boka en demo så tar vi det
            direkt.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item) => (
            <details key={item.q} className="faq-item reveal">
              <summary>
                {item.q}
                <span className="faq-plus">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* BLOGG */}
      <section className="blog-band">
        <div className="blog-inner">
          <div className="blog-head reveal">
            <div>
              <p className="eyebrow">05 · LÄSNING</p>
              <h2>Senaste från bloggen</h2>
            </div>
            <a href="/blogg" className="blog-all">
              Alla artiklar →
            </a>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <a key={post.slug} href={`/blogg/${post.slug}`} className="post-card reveal">
                <span className="tag">{post.category}</span>
                <h3>{post.title}</h3>
                <p className="excerpt">{post.excerpt}</p>
                <p className="read">{post.readTime} läsning</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="cta-section">
        <div className="reveal">
          <h2>
            Redo att <span className="signature-underline accent" style={{ color: 'var(--clay)' }}>alltid svara?</span>
          </h2>
          <p className="cta-text">
            Boka 15 minuter med David. Inget säljsnack, bara en demo av hur det faktiskt skulle
            låta för din verksamhet. Välj en tid som passar dig, alla dagar 08:00 till 17:00.
          </p>
          <button {...calAttrs} className="btn btn-clay btn-lg">
            Boka demo med David →
          </button>
          <p className="cta-mail">
            Eller mejla direkt: <a href="mailto:david@alltid.ai">david@alltid.ai</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Alltid Svar · alltid.ai</p>
        <p>david@alltid.ai</p>
      </footer>
    </main>
  )
}
