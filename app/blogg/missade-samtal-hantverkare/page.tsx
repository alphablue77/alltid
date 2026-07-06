import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Så mycket kostar missade samtal en hantverkare varje år',
  description:
    'Missade samtal kostar svenska hantverkare stora belopp varje år. Räkneexempel på vad ett obesvarat kundsamtal är värt för VVS, elektriker och byggföretag, och vad du kan göra åt det.',
  alternates: { canonical: 'https://alltid.ai/blogg/missade-samtal-hantverkare' },
  openGraph: {
    title: 'Så mycket kostar missade samtal en hantverkare varje år',
    description:
      'Räkneexempel på vad obesvarade kundsamtal faktiskt kostar hantverksföretag i förlorad intäkt varje år.',
    type: 'article',
    publishedTime: '2026-06-10',
    url: 'https://alltid.ai/blogg/missade-samtal-hantverkare',
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Så mycket kostar missade samtal en hantverkare varje år',
  description:
    'Räkneexempel på vad obesvarade kundsamtal kostar hantverksföretag i förlorad intäkt varje år, och vilka alternativ som finns.',
  datePublished: '2026-06-10',
  dateModified: '2026-07-03',
  inLanguage: 'sv-SE',
  author: { '@type': 'Person', name: 'David', url: 'https://alltid.ai/#om-oss' },
  publisher: { '@id': 'https://alltid.ai/#organization' },
  mainEntityOfPage: 'https://alltid.ai/blogg/missade-samtal-hantverkare',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Hem', item: 'https://alltid.ai' },
    { '@type': 'ListItem', position: 2, name: 'Blogg', item: 'https://alltid.ai/blogg' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Så mycket kostar missade samtal en hantverkare varje år',
      item: 'https://alltid.ai/blogg/missade-samtal-hantverkare',
    },
  ],
}

export default function Post() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav className="nav">
        <a href="/" className="nav-logo">
          Alltid <span>Svar</span>
        </a>
        <a href="/#kontakt" className="btn btn-ink">
          Boka demo
        </a>
      </nav>

      <article className="article">
        <p className="crumbs">
          <a href="/">Hem</a> · <a href="/blogg">Blogg</a> · Hantverkare
        </p>

        <span className="tag">Hantverkare</span>

        <h1>Så mycket kostar missade samtal en hantverkare varje år</h1>

        <p className="article-meta">
          Publicerad 10 juni 2026 · 6 min läsning · Av David, grundare av Alltid Svar
        </p>

        <div className="article-body">
          <p>
            Varje hantverkare vet känslan: du kommer ner från taket, kryper ut ur krypgrunden
            eller kliver ut ur bilen, och där sitter tre missade samtal från okända nummer. Inga
            röstmeddelanden. Vem var det? Vad ville de? Sanningen är att du sannolikt aldrig får
            veta, för kunden har redan ringt nästa firma i listan.
          </p>

          <h2>Varför kunden inte ringer tillbaka</h2>
          <p>
            När någon ringer en hantverkare har de oftast ett problem som behöver lösas nu: ett
            stopp i avloppet, en propp som gått, ett fönster som krossats. Behovet är akut och
            valmöjligheterna många. Den som inte får svar går vidare till nästa sökresultat, och
            den firma som svarar först får jobbet. Det är sällan illvilja eller otålighet, det är
            bara så köpbeteendet fungerar när problemet är brådskande.
          </p>

          <h2>Räkneexemplet som gör det konkret</h2>
          <p>
            Ta ett litet VVS-företag som exempel. Anta att du missar fem samtal i veckan under
            arbetstid, vilket är lågt räknat för en enmansfirma som faktiskt jobbar med händerna
            hela dagarna. Anta vidare att bara ett av de fem samtalen hade blivit ett jobb, och att
            ett genomsnittligt jobb är värt 8 000 kronor. Det är ett förlorat jobb i veckan, alltså
            ungefär 400 000 kronor om året i intäkt som gick till en konkurrent. För större firmor
            med fler inkommande samtal, eller för branscher med högre snittordervärden som bygg
            och fastighetsservice, blir siffran snabbt flera gånger större.
          </p>
          <p>
            Lägg till samtalen utanför arbetstid. Akuta ärenden bryr sig inte om kontorstider: en
            vattenläcka klockan 21 en söndag är värd mer för kunden än samma läcka en tisdag
            förmiddag, och den som svarar då kan ofta ta bättre betalt. De samtalen går idag
            nästan alltid förlorade helt.
          </p>

          <h2>Vanliga lösningar och varför de brister</h2>
          <p>
            Röstbrevlådan är den vanligaste lösningen och den sämsta: en stor andel uppringare
            lägger på utan att lämna meddelande, och av de som faktiskt talar in är många redan
            betjänade av en konkurrent när du ringer upp. En svarsservice med människor fångar
            samtalen men tar bara meddelanden, kostar per samtal och blir dyr utanför kontorstid.
            Att anställa någon för telefonen är för de flesta småföretag inte ens ett alternativ
            ekonomiskt.
          </p>

          <h2>Vad en AI-telefonsvarare ändrar</h2>
          <p>
            En modern AI-telefonsvarare svarar på varje samtal, dygnet runt, på naturlig svenska.
            Den tar reda på vad ärendet gäller, bokar in tid direkt i din kalender om det passar,
            och skickar en sammanfattning till din mobil så att du vet exakt vad som hänt när du
            tittar på telefonen nästa gång. Kunden får svar direkt och slutar leta vidare, och du
            behåller jobb som annars gått förlorade. Vad det kostar, och hur det står sig mot
            alternativen, har vi gått igenom i detalj i artikeln{' '}
            <a href="/blogg/vad-kostar-ai-telefonsvarare">vad kostar en AI-telefonsvarare</a>.
          </p>
          <p>
            Vill du räkna på din egen verksamhet? <a href="/#kontakt">Boka 15 minuter</a> så går vi
            igenom dina samtalsvolymer och vad de missade samtalen sannolikt kostar dig idag.
          </p>
        </div>

        <div className="related">
          <p>Läs också:</p>
          <a href="/blogg/vad-kostar-ai-telefonsvarare">
            Vad kostar en AI-telefonsvarare? Priser och jämförelse 2026
          </a>
          <a href="/blogg/aldrig-missa-kundsamtal">
            Sju tecken på att din verksamhet behöver en AI-receptionist
          </a>
        </div>
      </article>

      <footer className="footer">
        <p>© 2026 Alltid Svar · alltid.ai</p>
        <p>david@alltid.ai</p>
      </footer>
    </main>
  )
}
