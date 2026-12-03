import './globals.css';
import { Toaster } from 'sonner';
import AnalyticsProvider from '@/components/AnalyticsProvider';
import VoiceConsultant from '@/components/VoiceConsultant';
import { CERTIFICATIONS } from '@/components/Credentials';

export const metadata = {
  metadataBase: new URL('https://www.emergent-logic.ca'),
  title: {
    default: 'CRM Implementation Vancouver BC | Emergent Logic',
    template: '%s | Emergent Logic',
  },
  description: 'CRM implementation, cleanup, lead routing, and automation for Greater Vancouver businesses. HubSpot, Salesforce, and Zoho support from Surrey, BC.',
  keywords: ['CRM Implementation', 'Salesforce Consultant', 'HubSpot Consultant', 'Marketing Automation', 'Surrey', 'Vancouver', 'Abbotsford', 'Langley', 'Coquitlam', 'Greater Vancouver', 'BC', 'Canada'],
  authors: [{ name: 'Emergent Logic' }],
  creator: 'Emergent Logic',
  publisher: 'Emergent Logic',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://www.emergent-logic.ca',
    siteName: 'Emergent Logic',
    title: 'CRM Implementation Vancouver BC | Emergent Logic',
    description: 'Practical CRM implementation, cleanup, lead routing, and automation for Greater Vancouver businesses.',
    images: [{ url: 'https://www.emergent-logic.ca/og-image.png', width: 1200, height: 630, alt: 'Emergent Logic - CRM Implementation Vancouver BC' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CRM Implementation Vancouver BC | Emergent Logic',
    description: 'Practical CRM implementation, cleanup, lead routing, and automation for Greater Vancouver businesses.',
    images: ['https://www.emergent-logic.ca/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.emergent-logic.ca' },
};

const organizationId = 'https://www.emergent-logic.ca/#organization';
const namanId = 'https://www.emergent-logic.ca/#naman-kharbanda';
const googleBusinessProfileMapUrl = 'https://www.google.com/maps/search/?api=1&query=Emergent%20Logic%20Consulting&query_place_id=ChIJc3FCXsGbsQwRDXMYESadpec';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
      '@id': organizationId,
      name: 'Emergent Logic',
      url: 'https://www.emergent-logic.ca',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.emergent-logic.ca/brand/emergent-logic-primary-logo-dark-500.png',
        width: 500,
        height: 500,
      },
      image: 'https://www.emergent-logic.ca/og-image.png',
      sameAs: [
        'https://www.instagram.com/emergentlogiccrm/',
        'https://www.linkedin.com/company/emergent-logic-consulting/',
      ],
      employee: { '@id': namanId },
      hasMap: googleBusinessProfileMapUrl,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'Google Place ID',
        value: 'ChIJc3FCXsGbsQwRDXMYESadpec',
      },
      description: 'CRM implementation, integration, automation, cleanup, and lead capture systems for Canadian businesses.',
      hasCredential: CERTIFICATIONS.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.name,
        recognizedBy: { '@type': 'Organization', name: cert.issuer },
      })),
      foundingDate: '2026',
      telephone: '+1-778-486-2331',
      email: 'info@emergent-logic.ca',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales and customer support',
        telephone: '+1-778-486-2331',
        email: 'info@emergent-logic.ca',
        areaServed: 'CA',
        availableLanguage: ['English'],
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Surrey',
        addressRegion: 'BC',
        addressCountry: 'CA',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 49.1913,
        longitude: -122.8490,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      areaServed: [
        { '@type': 'City', name: 'Surrey' },
        { '@type': 'City', name: 'Vancouver' },
        { '@type': 'City', name: 'Burnaby' },
        { '@type': 'City', name: 'Richmond' },
        { '@type': 'City', name: 'Langley' },
        { '@type': 'City', name: 'Coquitlam' },
        { '@type': 'City', name: 'Abbotsford' },
        { '@type': 'AdministrativeArea', name: 'British Columbia' },
        { '@type': 'Country', name: 'Canada' },
      ],
      knowsAbout: [
        'CRM implementation',
        'CRM cleanup',
        'HubSpot consulting',
        'Salesforce consulting',
        'Zoho CRM',
        'Odoo',
        'GoHighLevel',
        'CRM integration',
        'Marketing automation',
        'Lead capture systems',
        'Sales operations',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'CRM Consulting Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'CRM Implementation',
              url: 'https://www.emergent-logic.ca/services/crm-implementation',
              serviceType: 'CRM implementation',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'HubSpot Consulting',
              url: 'https://www.emergent-logic.ca/services/hubspot-consulting',
              serviceType: 'HubSpot consulting',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'CRM Cleanup',
              url: 'https://www.emergent-logic.ca/services/crm-cleanup',
              serviceType: 'CRM cleanup and data hygiene',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Marketing Automation',
              url: 'https://www.emergent-logic.ca/services/marketing-automation',
              serviceType: 'Marketing automation',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Lead Capture Websites',
              url: 'https://www.emergent-logic.ca/services/lead-capture-websites',
              serviceType: 'Lead capture website development',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI Chatbot Automation',
              url: 'https://www.emergent-logic.ca/services/ai-chatbot-automation',
              serviceType: 'AI chatbot lead qualification and CRM automation',
              provider: { '@id': organizationId },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI Automation Consulting',
              url: 'https://www.emergent-logic.ca/services/ai-automation-consulting',
              serviceType: 'AI workflow automation, n8n automation, and CRM automation consulting',
              provider: { '@id': organizationId },
            },
          },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': namanId,
      name: 'Naman Kharbanda',
      jobTitle: 'Consultant',
      worksFor: { '@id': organizationId },
      image: 'https://www.emergent-logic.ca/images/team/naman-kharbanda-400.webp',
      sameAs: ['https://www.linkedin.com/in/naman-kharbanda-33b049325/'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.emergent-logic.ca/#website',
      url: 'https://www.emergent-logic.ca',
      name: 'Emergent Logic',
      publisher: { '@id': organizationId },
      inLanguage: 'en-CA',
      about: { '@id': organizationId },
    },
  ],
};

export default function RootLayout({ children }) {
  const voiceAgentEnabled =
    process.env.VOICE_AGENT_ENABLED === 'true' && Boolean(process.env.OPENAI_API_KEY);

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#1E3A5F" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
        <VoiceConsultant enabled={voiceAgentEnabled} />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
