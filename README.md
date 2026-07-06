# Alltid Svar (alltid.ai)

Ny sajt byggd med Next.js 15, ren CSS (ingen Tailwind), Cal.com-bokning och full SEO/AEO.

## Kör lokalt
npm install
npm run dev

## Deploy till GitHub + Vercel (terminal)
1. Skapa ett NYTT tomt repo pa github.com (t.ex. alltid-svar-v2)
2. I den har mappen:
   git init
   git add -A
   git commit -m "Ny sajt v2"
   git branch -M main
   git remote add origin https://github.com/DITT-ANVANDARNAMN/alltid-svar-v2.git
   git push -u origin main
3. I Vercel: Add New Project -> importera alltid-svar-v2 -> Deploy (inga installningar behover andras)
4. Flytta domanen: oppna det NYA projektet -> Settings -> Domains -> lagg till alltid.ai och www.alltid.ai
   (Vercel fragar om du vill flytta domanen fran det gamla projektet: svara ja)
5. Radera det gamla projektet i Vercel nar allt fungerar

## Efter deploy
- Google Search Console: skicka in https://alltid.ai/sitemap.xml
- Cal.com: satt tillganglighet 08:00-17:00 alla dagar under Availability, verifiera att kontot ar david@alltid.ai
- Lagg till og-image.png (1200x630) och logo.png i public/-mappen nar du har dem
