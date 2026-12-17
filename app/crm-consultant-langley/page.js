import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrackedCTA from '@/components/TrackedCTA';
import WhoYouWorkWith from '@/components/WhoYouWorkWith';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Factory, HardHat, MapPin, Store, Tractor } from 'lucide-react';

const canonicalUrl = 'https://www.emergent-logic.ca/crm-consultant-langley';

export const metadata = {
  title: 'CRM Consultant Langley BC',
  description: 'Langley CRM consultant for HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other CRMs: implementation, cleanup, lead routing, reporting and training.',
  alternates: {
    canonical: canonicalUrl,
    languages: { 'en-CA': canonicalUrl },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    title: 'CRM Consultant Langley | Emergent Logic',
    description: 'Langley CRM consultant for HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other CRMs: implementation, cleanup, lead routing, reporting and training.',
    url: canonicalUrl,
    siteName: 'Emergent Logic',
    images: [{
      url: 'https://www.emergent-logic.ca/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Emergent Logic CRM consulting for Langley businesses',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CRM Consultant Langley | Emergent Logic',
    description: 'Langley CRM consultant for HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other CRMs: implementation, cleanup, lead routing, reporting and training.',
    images: ['https://www.emergent-logic.ca/og-image.png'],
  },
};

const areas = [
  {
    icon: Factory,
    title: 'Gloucester Industrial Estates and northwest Langley',
    text: 'The Township places its manufacturing in three industrial areas: northwest Langley, Gloucester and Aldergrove. Gloucester, in the northeast, hosts applied technology, manufacturing, warehousing and logistics, and transportation firms. For these businesses the CRM question is usually quotes, distributor accounts and repeat orders, and whether sales can see them without asking the office.',
  },
  {
    icon: Store,
    title: 'Langley City and Willowbrook',
    text: 'Langley City is a separate municipality from the Township, with its own downtown and commercial core. Retail, professional services and clinics here live on bookings, walk-ins and referrals, so the useful CRM work is capturing every inquiry, booking it and following up when someone does not show.',
  },
  {
    icon: Tractor,
    title: 'Farms, agri-business and rural Langley',
    text: 'Agriculture is one of the sectors the Township lists. Farm businesses, suppliers and agri-tourism operators often sell seasonally and to a known group of buyers. A light CRM that records each buyer, what they ordered and when to call before next season is often worth more than automation.',
  },
  {
    icon: HardHat,
    title: 'Construction, trades and film services',
    text: 'Construction and creative and film work are both on the Township sector list. Both run on estimates, crews and short deadlines. Fast lead response, a booked site visit and one owner per estimate matter more than a long nurture sequence.',
  },
];

const platformNotes = [
  { name: 'HubSpot', href: '/services/hubspot-consulting', text: 'Good when a Langley retailer or service firm wants forms, email and a simple pipeline the whole team can learn quickly.' },
  { name: 'Salesforce', href: '/services/salesforce-consulting', text: 'Worth it for Gloucester-area manufacturers and distributors with dealer hierarchies, approvals or several sales territories.' },
  { name: 'Zoho CRM', href: '/services/zoho-crm-implementation', text: 'A sensible budget choice for a small Langley sales team that wants structure without heavy administration.' },
  { name: 'Odoo', href: '/services/odoo-implementation', text: 'Fits when inventory, quoting and invoicing should live in the same system as the sales pipeline.' },
  { name: 'GoHighLevel', href: '/services/gohighlevel-implementation', text: 'Suits trades, clinics and studios that live on texting, booking links and missed-call follow-up.' },
];

const faqs = [
  {
    q: 'Do you work with businesses in both Langley City and the Township of Langley?',
    a: 'Yes. They are two separate municipalities, and we work with businesses in both, including Willowbrook, Walnut Grove, Aldergrove and the Gloucester and northwest Langley industrial areas. We are based in next-door Surrey and have no Langley office.',
  },
  {
    q: 'We run a manufacturing or distribution business in Gloucester. Where would you start?',
    a: 'With the path from quote to order. We look at where quotes are created, who follows them up, how repeat orders are tracked and what the accounting or ERP system already holds. The first build usually gives sales one view of open quotes and stalled accounts.',
  },
  {
    q: 'Which CRM should a Langley trade or service business use?',
    a: 'If most leads arrive by phone, text or booking link, GoHighLevel or HubSpot with booking and texting set up properly is often enough. If you also manage parts, inventory or invoicing, Odoo can be a better fit. We compare them against how your crew actually books and follows up work.',
  },
  {
    q: 'Will the SkyTrain extension change anything for Langley businesses?',
    a: 'The Surrey Langley SkyTrain line, with stations including Willowbrook and Langley City Centre, is expected to open in 2029. If you expect more walk-in or commuter traffic, it is worth making sure new inquiries are captured and followed up before then. We make no forecast about its effect on any business.',
  },
  {
    q: 'Can you work with the Zoho CRM we already have?',
    a: 'Yes. Zoho CRM cleanup, setup, migration and workflow work is part of what we do for Langley businesses, mostly delivered remotely from Surrey. See our Zoho CRM page.',
    link: { href: '/services/zoho-crm-implementation', label: 'Zoho CRM page' },
  },
  {
    q: 'What does a Langley CRM project cost?',
    a: 'It is quoted after a discovery call, once we know the users, data, platform and integrations involved. The proposal sets out what is in and out of scope and the acceptance checks, and the price is agreed before work begins.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: 'Langley CRM consultant for manufacturers, trades, farms and local services',
      description: metadata.description,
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
      name: 'CRM Consulting in Langley, BC',
      serviceType: 'CRM selection, implementation, cleanup, lead routing, integration and training',
      description: 'CRM consulting for businesses in Langley City and the Township of Langley using HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other supported platforms.',
      provider: { '@id': 'https://www.emergent-logic.ca/#organization' },
      url: canonicalUrl,
      areaServed: [
        { '@type': 'City', name: 'City of Langley' },
        { '@type': 'AdministrativeArea', name: 'Township of Langley' },
        { '@type': 'AdministrativeArea', name: 'British Columbia' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.emergent-logic.ca' },
        { '@type': 'ListItem', position: 2, name: 'CRM Consulting Services', item: 'https://www.emergent-logic.ca/services/crm-implementation' },
        { '@type': 'ListItem', position: 3, name: 'CRM Consultant Langley', item: canonicalUrl },
      ],
    },
  ],
};

export default function CrmConsultantLangley() {
  return (
    <main className="min-h-screen bg-[#FBFBFF]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <section className="overflow-hidden bg-[#1E3A5F] pb-12 pt-28 md:pb-16 md:pt-32">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Services', href: '/services/crm-implementation' },
            { label: 'CRM Consultant Langley', href: '/crm-consultant-langley' },
          ]} tone="dark" />
          <div className="mb-4 flex items-center gap-2 text-[#C7D7FE]">
            <MapPin className="h-5 w-5 flex-shrink-0" />
            <span>Langley City and the Township of Langley</span>
          </div>
          <h1 className="mb-4 max-w-4xl break-words text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Langley CRM consultant for manufacturers, trades, farms and local services
          </h1>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">
            From Gloucester manufacturers to Langley City clinics and Aldergrove farms, we set up and fix CRMs so quotes, bookings and repeat customers stop slipping through. We work in HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo or the CRM you already have.
          </p>
          <div className="flex max-w-3xl flex-col gap-4 sm:flex-row sm:flex-wrap">
            <TrackedCTA ctaName="Langley CRM Lead Follow-Up Audit" destination="/lead-follow-up-audit">
              <Button asChild size="lg" className="w-full bg-white text-[#1E3A5F] hover:bg-[#EEF2FF] sm:w-auto">
                <Link href="/lead-follow-up-audit">
                  Get a Free 5-Point Audit <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </TrackedCTA>
            <TrackedCTA ctaName="Langley CRM Consultation" destination="calendly">
              <Button asChild size="lg" className="w-full border border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white sm:w-auto">
                <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">
                  Book a CRM Consultation
                </a>
              </Button>
            </TrackedCTA>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16" aria-labelledby="langley-answer">
        <div className="container mx-auto max-w-4xl px-4">
          <Badge className="mb-4 bg-[#EEF2FF] text-[#4B37C8] hover:bg-[#EEF2FF]">Short answer</Badge>
          <h2 id="langley-answer" className="mb-4 text-3xl font-bold text-[#101828]">Why does a Langley business call a CRM consultant?</h2>
          <p className="mb-4 text-lg leading-relaxed text-[#475467]">
            Usually because customers are being lost between the first inquiry and the second conversation. Quotes go unanswered, a booking request sits in a shared inbox, or the only record of a good customer is in one salesperson&apos;s phone. We map how your business actually sells, then set up the CRM so every inquiry has an owner and a next date.
          </p>
          <p className="text-lg leading-relaxed text-[#475467]">
            Langley is two municipalities, Langley City and the Township of Langley, and the Township alone lists aerospace, agriculture, construction, creative and film, manufacturing, tourism and sport hosting, transportation and wholesale trade among its sectors. A CRM for a Gloucester distributor looks nothing like one for a Willowbrook clinic, so we start from your sector, not a template.
          </p>
        </div>
      </section>

      <section className="border-y border-[#D0D5DD] bg-[#FBFBFF] py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-4xl">
            <h2 className="mb-4 text-3xl font-bold text-[#101828]">What CRM work fits each part of Langley?</h2>
            <p className="text-lg leading-relaxed text-[#475467]">Four business areas, four different follow-up problems.</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {areas.map((a) => (
              <div key={a.title} className="rounded-lg border border-[#D0D5DD] bg-white p-6">
                <a.icon className="mb-3 h-7 w-7 text-[#4B37C8]" />
                <h3 className="mb-2 text-xl font-bold text-[#101828]">{a.title}</h3>
                <p className="leading-relaxed text-[#475467]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-3xl font-bold text-[#101828]">Which CRM platform suits which Langley business?</h2>
          <p className="mb-6 text-lg leading-relaxed text-[#475467]">A starting point only. The recommendation comes after we have seen your process and data.</p>
          <ul className="space-y-4">
            {platformNotes.map((p) => (
              <li key={p.name} className="rounded-lg border border-[#D0D5DD] p-5">
                <Link href={p.href} className="text-lg font-semibold text-[#4B37C8] hover:underline">{p.name}</Link>
                <p className="mt-1 text-[#475467]">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#1E3A5F] py-14 text-white">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-3xl font-bold">Is the work done in Langley or remotely?</h2>
          <p className="mb-4 text-lg leading-relaxed text-white/80">
            Mostly remotely, from our base in Surrey next door. Discovery calls, configuration, imports and testing happen over video calls and shared screens. When it helps to see a warehouse, a front desk or a sales meeting in person, or to train a crew in one room, we plan the visit into the proposal. We do not claim a Langley office.
          </p>
          <p className="text-lg leading-relaxed text-white/80">
            Our focus is customer follow-up, sales pipelines and reporting: the CRM and the process around it. We do not offer accounting, legal or general business advice.
          </p>
        </div>
      </section>

      <section className="bg-[#FBFBFF] py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-3xl font-bold text-[#101828]">Where to go next</h2>
          <ul className="list-disc space-y-2 pl-6 text-lg text-[#475467]">
            <li><Link href="/services/crm-implementation" className="font-medium text-[#4B37C8] hover:underline">CRM implementation</Link> for a new or rebuilt CRM.</li>
            <li><Link href="/services/crm-cleanup" className="font-medium text-[#4B37C8] hover:underline">CRM cleanup</Link> when duplicates and old fields have made the data hard to trust.</li>
            <li><Link href="/industries/manufacturing-distribution" className="font-medium text-[#4B37C8] hover:underline">CRM for manufacturers and distributors</Link>, for Gloucester and northwest Langley firms.</li>
            <li><Link href="/blog/excel-to-crm-migration-repeat-order-businesses" className="font-medium text-[#4B37C8] hover:underline">Moving repeat-order customers from Excel to a CRM</Link>.</li>
            <li><Link href="/crm-consultant-abbotsford" className="font-medium text-[#4B37C8] hover:underline">Abbotsford and Fraser Valley CRM consulting</Link>, if you also operate further east.</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#D0D5DD] bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-[#101828]">Langley CRM questions</h2>
            <div className="divide-y divide-[#D0D5DD] border-y border-[#D0D5DD]">
              {faqs.map((faq) => (
                <article key={faq.q} className="py-6">
                  <h3 className="mb-3 text-xl font-bold text-[#101828]">{faq.q}</h3>
                  <p className="leading-relaxed text-[#475467]">
                    {faq.link ? (
                      <>
                        {faq.a.slice(0, faq.a.lastIndexOf(faq.link.label))}
                        <Link href={faq.link.href} className="font-semibold text-[#4B37C8] hover:underline">{faq.link.label}</Link>
                        {faq.a.slice(faq.a.lastIndexOf(faq.link.label) + faq.link.label.length)}
                      </>
                    ) : faq.a}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-8 text-sm text-[#667085]">
              Sources: Township of Langley Economic Development,{' '}
              <a href="https://invest.tol.ca/contact/" className="underline" target="_blank" rel="noopener noreferrer">sector list</a>; Township of Langley,{' '}
              <a href="https://www.tol.ca/en/invest/resources/discover/Document-Feed/Business-Profiles/Manufacturing---EID-Sector-Profiles.pdf" className="underline" target="_blank" rel="noopener noreferrer">Manufacturing sector profile</a> and{' '}
              <a href="https://www.tol.ca/en/invest/resources/live/Document-Feed/EID-CommProf-Aldergrove.pdf" className="underline" target="_blank" rel="noopener noreferrer">Aldergrove (including Gloucester Industrial Estates) community profile</a>; Province of BC,{' '}
              <a href="https://surreylangleyskytrain.gov.bc.ca/project-overview/" className="underline" target="_blank" rel="noopener noreferrer">Surrey Langley SkyTrain project overview</a>.
            </p>
          </div>
        </div>
      </section>

      <WhoYouWorkWith compact />

      <section className="bg-[#1E3A5F] py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-3xl font-bold">Book a Langley CRM call</h2>
          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/80">
            Thirty minutes to talk through how customers reach you, where their details end up and what is slipping. If a project makes sense, the scope and price come in writing afterwards.
          </p>
          <TrackedCTA ctaName="Langley CRM Final Consultation" destination="calendly">
            <Button asChild size="lg" className="bg-white text-[#1E3A5F] hover:bg-[#EEF2FF]">
              <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">
                Book a CRM Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </TrackedCTA>
          <p className="mt-5 text-sm text-white/60">Updated December 17, 2026.</p>
        </div>
      </section>

      <Footer />
      <CookieConsent />
    </main>
  );
}
