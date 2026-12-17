import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrackedCTA from '@/components/TrackedCTA';
import WhoYouWorkWith from '@/components/WhoYouWorkWith';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Tractor, Factory, Plane, HardHat } from 'lucide-react';

const canonicalUrl = 'https://www.emergent-logic.ca/crm-consultant-abbotsford';
const description = 'CRM consulting for Abbotsford and Fraser Valley businesses in agri-food, manufacturing, aerospace, construction and transportation. HubSpot, Salesforce, Zoho CRM, Odoo, GoHighLevel and other CRMs.';

export const metadata = {
  title: 'CRM Consultant Abbotsford & Fraser Valley',
  description,
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'CRM Consultant Abbotsford & Fraser Valley | Emergent Logic',
    description,
    url: canonicalUrl,
    images: [{ url: 'https://www.emergent-logic.ca/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CRM Consultant Abbotsford & Fraser Valley | Emergent Logic',
    description,
    images: ['https://www.emergent-logic.ca/og-image.png'],
  },
};

const sectors = [
  {
    icon: Tractor,
    title: 'Agriculture and agri-food',
    text: 'Growers, processors and suppliers often sell to a small number of buyers with seasonal peaks. The CRM work is usually account history, contracts and reorder timing, so a quiet buyer is noticed before the season starts rather than after.',
  },
  {
    icon: Factory,
    title: 'Manufacturing and distribution',
    text: 'Quotes, dealer or distributor accounts and repeat orders tend to live in spreadsheets and the accounting system. We connect the quote-to-order path so sales can see open quotes, stalled reorders and which rep owns each account.',
  },
  {
    icon: Plane,
    title: 'Aerospace and aviation suppliers',
    text: 'Long sales cycles, technical approvals and several contacts at one customer. The CRM needs clean account hierarchies, opportunity stages that match the approval steps, and notes the next person can follow.',
  },
  {
    icon: HardHat,
    title: 'Construction, trades and transportation',
    text: 'Estimates, site visits and dispatch move fast. The priority is fast lead response, booked appointments and a clear owner for every estimate, often with texting and calendar booking tied into the CRM.',
  },
];

const faqs = [
  {
    q: 'Do you come on site in Abbotsford, Chilliwack or Mission?',
    a: 'We are based in Surrey, so Abbotsford, Chilliwack and Mission are a drive along Highway 1, not a flight. Discovery calls, configuration and most training run remotely. When a workshop, warehouse walk-through or in-person training session is genuinely useful, it is agreed and written into the proposal. We do not have an office in the Fraser Valley.',
  },
  {
    q: 'We are a seasonal agri-food business. Is a CRM worth it?',
    a: 'Often yes, if a few large buyers or growers make up most of the revenue. A simple CRM that tracks each account, its contacts, last order and next expected order can replace the spreadsheet that only one person understands. We start with the accounts and reorder timing, not with marketing automation.',
  },
  {
    q: 'Our quotes and orders live in our ERP or accounting system. Can the CRM connect to it?',
    a: 'In many cases, yes. Odoo can run CRM, quoting and inventory in one system, and HubSpot, Salesforce and Zoho CRM can connect to many accounting and ERP tools. Whether a connection is practical depends on the systems you run, so we confirm technical fit before it goes into the scope.',
  },
  {
    q: 'Which CRM suits a Fraser Valley manufacturer or distributor?',
    a: 'It depends on how orders flow. Teams that already run Odoo for inventory or invoicing often extend it. Teams with complex dealer networks or approvals may fit Salesforce. Smaller sales teams often start with HubSpot or Zoho CRM. We compare them against your process before recommending one.',
  },
  {
    q: 'How is pricing set for a Fraser Valley CRM project?',
    a: 'After discovery. The written proposal lists what is included, what is not, the dependencies and the acceptance checks, and the price is agreed before any work starts. We do not publish package prices for this kind of work.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: 'CRM consultant for Abbotsford and Fraser Valley businesses',
      description,
      url: canonicalUrl,
      mainEntityOfPage: canonicalUrl,
      inLanguage: 'en-CA',
      datePublished: '2026-08-28',
      dateModified: '2026-12-17',
      author: { '@id': 'https://www.emergent-logic.ca/#organization' },
      publisher: { '@id': 'https://www.emergent-logic.ca/#organization' },
      image: 'https://www.emergent-logic.ca/og-image.png',
      about: { '@id': `${canonicalUrl}#service` },
    },
    {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: 'CRM consulting for Abbotsford and the Fraser Valley',
      serviceType: 'CRM selection, implementation, cleanup, integration and training',
      provider: { '@id': 'https://www.emergent-logic.ca/#organization' },
      url: canonicalUrl,
      areaServed: [
        { '@type': 'City', name: 'Abbotsford' },
        { '@type': 'City', name: 'Chilliwack' },
        { '@type': 'City', name: 'Mission' },
        { '@type': 'AdministrativeArea', name: 'Fraser Valley Regional District' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
};

export default function CrmConsultantAbbotsford() {
  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <section className="overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 pb-16 pt-32">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: 'CRM Consultant Abbotsford & Fraser Valley', href: '/crm-consultant-abbotsford' },
          ]} tone="dark" />
          <div className="mb-4 flex items-center gap-2 text-emerald-200"><MapPin className="h-5 w-5" /><span>Abbotsford, Chilliwack, Mission and the Fraser Valley</span></div>
          <h1 className="mb-4 max-w-4xl break-words text-4xl font-bold leading-tight text-white md:text-5xl">CRM consultant for Abbotsford and Fraser Valley businesses</h1>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">
            Fraser Valley companies tend to run on a few big accounts, seasonal demand and quotes that sit in someone&apos;s inbox. We set up or fix the CRM so every account, quote and reorder has an owner and a date, in HubSpot, Salesforce, Zoho CRM, Odoo, GoHighLevel or the CRM you already pay for.
          </p>
          <div className="flex max-w-3xl flex-col gap-4 sm:flex-row sm:flex-wrap">
            <TrackedCTA ctaName="Abbotsford CRM Consultation" destination="calendly">
              <Button asChild size="lg" className="w-full bg-white text-emerald-950 hover:bg-emerald-50 sm:w-auto">
                <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">Book a CRM Consultation <ArrowRight className="ml-2 h-5 w-5" /></a>
              </Button>
            </TrackedCTA>
            <Button asChild size="lg" variant="outline" className="w-full !border-white/40 !bg-transparent !text-white hover:!bg-white/10 hover:!text-white sm:w-auto">
              <Link href="/lead-follow-up-audit">Get a free lead follow-up audit</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="mb-3 text-sm font-semibold text-emerald-800">Updated December 17, 2026</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Who is this page for?</h2>
          <p className="mb-4 text-lg leading-relaxed text-gray-700">
            Owners and sales or operations managers in the Fraser Valley who know their customer follow-up depends on memory and spreadsheets. The Fraser Valley Regional District has six member municipalities: Abbotsford, Chilliwack, Mission, Hope, Kent and Harrison Hot Springs. Abbotsford is the largest, with 153,875 residents in the 2021 Census. We also work with businesses in neighbouring Langley.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            The City of Abbotsford lists aerospace and aviation, agriculture and agri-tech, and manufacturing among its key industries, alongside construction, health care and transportation. Its 2024–2025 business retention and expansion plan names the same core sectors plus clean technology and information technology as growth areas. Those are the businesses this page is written for.
          </p>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-8 max-w-4xl">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">What does CRM work look like in each Fraser Valley sector?</h2>
            <p className="text-lg text-gray-700">The problem a CRM has to solve changes with how a business sells. These are the patterns we plan for.</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {sectors.map((s) => (
              <div key={s.title} className="rounded-lg border border-gray-200 bg-white p-6">
                <s.icon className="mb-3 h-7 w-7 text-emerald-700" />
                <h3 className="mb-2 text-xl font-bold text-gray-900">{s.title}</h3>
                <p className="leading-relaxed text-gray-700">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-4xl text-gray-700">
            Selling property or running a brokerage in the valley? Our guide to <Link href="/blog/real-estate-lead-follow-up-crm" className="font-medium text-emerald-800 hover:underline">real estate lead follow-up and CRM routing</Link> covers the long-cycle buyer and seller follow-up that agents struggle with. Manufacturers can also read our page on <Link href="/industries/manufacturing-distribution" className="font-medium text-emerald-800 hover:underline">CRM for manufacturers and distributors</Link>.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">How do on-site visits and remote work fit together?</h2>
          <p className="mb-4 text-lg leading-relaxed text-gray-700">
            We work from Surrey. Most of a CRM project, including discovery interviews, configuration, data imports and testing, happens over video calls and shared screens, which keeps travel out of your budget. A visit makes sense when we need to watch how orders move through a warehouse or plant floor, or when a team learns better in a room together. Those visits are planned in the proposal, not added later.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            If your platform is already chosen, start with <Link href="/services/crm-implementation" className="font-medium text-emerald-800 hover:underline">CRM implementation</Link>, <Link href="/services/odoo-implementation" className="font-medium text-emerald-800 hover:underline">Odoo implementation</Link> or <Link href="/services/salesforce-consulting" className="font-medium text-emerald-800 hover:underline">Salesforce consulting</Link>. For general Metro Vancouver coverage, see our <Link href="/crm-consultant-vancouver" className="font-medium text-emerald-800 hover:underline">Vancouver CRM consultant page</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50 py-14">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">Fraser Valley CRM questions</h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {faqs.map((faq) => (
              <article key={faq.q} className="py-5">
                <h3 className="mb-2 text-xl font-bold text-gray-900">{faq.q}</h3>
                <p className="leading-relaxed text-gray-700">{faq.a}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-600">
            Sources: Fraser Valley Regional District,{' '}
            <a href="https://www.fvrd.ca/EN/main/about-the-fvrd/member-municipalities.html" className="underline" target="_blank" rel="noopener noreferrer">Member Municipalities</a> (2021 Census populations); City of Abbotsford,{' '}
            <a href="https://www.abbotsford.ca/business-development/economic-development/investment-abbotsford" className="underline" target="_blank" rel="noopener noreferrer">Invest in Abbotsford</a>; City of Abbotsford,{' '}
            <a href="https://abbotsford.ca/sites/default/files/2024-11/2024-2025%20Business%20Retention%20%2B%20Expansion%20Strategy%20-%20Priorities%20and%20Action%20Plan.pdf" className="underline" target="_blank" rel="noopener noreferrer">2024–2025 Business Retention + Expansion Strategy</a>.
          </p>
        </div>
      </section>

      <WhoYouWorkWith compact />

      <section className="bg-gradient-to-br from-emerald-900 to-teal-800 py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">Talk through your Fraser Valley CRM problem</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">Thirty minutes on the call: what you sell, where customer information lives today, and what keeps slipping. You leave with a clear next step, whether or not we work together.</p>
          <TrackedCTA ctaName="Abbotsford CRM Final Consultation" destination="calendly">
            <Button asChild size="lg" className="bg-white text-emerald-950 hover:bg-emerald-50">
              <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">Book a CRM Consultation <ArrowRight className="ml-2 h-5 w-5" /></a>
            </Button>
          </TrackedCTA>
        </div>
      </section>

      <Footer />
      <CookieConsent />
    </main>
  );
}
