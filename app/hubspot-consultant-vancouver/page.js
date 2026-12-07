import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhoYouWorkWith from '@/components/WhoYouWorkWith';
import CookieConsent from '@/components/CookieConsent';
import Breadcrumbs from '@/components/Breadcrumbs';
import TrackedCTA from '@/components/TrackedCTA';
import ServiceIllustration from '@/components/ServiceIllustration';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, MapPin, Zap, BarChart3, Globe, Settings } from 'lucide-react';

export const metadata = {
  title: 'HubSpot Consultant Vancouver | CRM Setup',
  description: 'HubSpot consultant for Vancouver teams needing CRM setup, cleanup, migration, workflow repair, or help finishing an incomplete implementation.',
  alternates: { canonical: 'https://www.emergent-logic.ca/hubspot-consultant-vancouver' },
  openGraph: {
    title: 'HubSpot Consultant Vancouver | Emergent Logic',
    description: 'HubSpot consultant for Vancouver teams needing CRM setup, cleanup, migration, workflow repair, or help finishing an incomplete implementation.',
    url: 'https://www.emergent-logic.ca/hubspot-consultant-vancouver',
    images: [{ url: 'https://www.emergent-logic.ca/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HubSpot Consultant Vancouver | Emergent Logic',
    description: 'HubSpot consultant for Vancouver teams needing CRM setup, cleanup, migration, workflow repair, or help finishing an incomplete implementation.',
  },
};

const services = [
  { title: 'HubSpot CRM Setup', description: 'A written scope can cover pipelines, deal stages, contact properties, templates, permissions, and decision-ready dashboards.' },
  { title: 'Marketing Hub Automation', description: 'Workflow design for lead nurturing, email sequences, scoring, testing, suppression, and campaign attribution.' },
  { title: 'Sales Hub Configuration', description: 'Configuration can cover meetings, email tracking, deal pipelines, quotes, ownership, tasks, and sales reporting.' },
  { title: 'HubSpot CMS Development', description: 'Landing pages, blog templates, forms, and CRM-connected website components can be scoped where the HubSpot tier supports them.' },
  { title: 'Service Hub Setup', description: 'Ticketing, knowledge-base, customer-portal, feedback, and service-automation requirements can be assessed and configured by scope.' },
  { title: 'Migration & Integration', description: 'Migration starts with source inventory, field mapping, test imports, validation, rollback planning, and approval before production changes.' },
];

const hubs = [
  { icon: Zap, name: 'Marketing Hub', desc: 'Automation & nurturing' },
  { icon: BarChart3, name: 'Sales Hub', desc: 'Pipeline & forecasting' },
  { icon: Globe, name: 'Content Hub', desc: 'Websites & landing pages' },
  { icon: Settings, name: 'Operations Hub', desc: 'Data sync & workflows' },
];

const reasons = [
  'Local presence — we serve Metro Vancouver from our Surrey, BC office',
  'Listed in HubSpot’s Solutions directory (no partner tier claimed)',
  'AI-assisted analysis with human review before high-impact changes',
  'Process, ownership, and reporting rules are defined before automation',
  'Practical scope and transparent estimates before work starts',
  'Testing, training, and post-launch support are defined in the proposal',
];

const leakSignals = [
  {
    title: 'Lifecycle stages are unclear',
    description: 'Leads, subscribers, MQLs, SQLs, opportunities, and customers should mean something specific. If each person on the team interprets them differently, reporting becomes unreliable.'
  },
  {
    title: 'Website leads do not create clear next steps',
    description: 'A form submission should capture source, request type, owner, priority, and next follow-up. If that information stays in email, the CRM is already behind.'
  },
  {
    title: 'Workflows exist, but nobody fully trusts them',
    description: 'Many HubSpot portals have old workflows still running, duplicated rules, missing suppression logic, or automation that was built around a process the team no longer follows.'
  },
  {
    title: 'Reports show activity, not useful decisions',
    description: 'Dashboards should answer what is stuck, who owns it, what needs follow-up, and which channel is producing qualified pipeline. Otherwise the CRM becomes a data display, not an operating system.'
  },
];

const rolloutGates = [
  {
    step: '01',
    title: 'Confirm what is already built',
    description: 'Inventory pipelines, properties, workflows, reports, integrations, permissions, documentation, and unresolved decisions before recommending more configuration.'
  },
  {
    step: '02',
    title: 'Close the operating decisions',
    description: 'Define stage entry and exit rules, ownership, exceptions, required fields, lifecycle definitions, and reporting logic so the portal reflects how the team actually works.'
  },
  {
    step: '03',
    title: 'Test with representative users',
    description: 'Use controlled records and realistic scenarios to test data entry, automation, alerts, handoffs, permissions, dashboards, and exception paths before a wider release.'
  },
  {
    step: '04',
    title: 'Set production acceptance gates',
    description: 'Document what must pass, who approves it, which dependencies remain, and how affected processes will be restored if a production change behaves unexpectedly.'
  },
  {
    step: '05',
    title: 'Release, train, and stabilize',
    description: 'Move approved configuration into production, train users around their roles, record open issues, and leave the internal owner with usable documentation and a support path.'
  },
];

const faqs = [
  { q: 'What happens after I request a HubSpot implementation review?', a: 'Tell us which HubSpot products you use, what is already built and which process needs attention. We review the request to confirm fit and the information needed for discovery. Any portal access, configuration work, testing, training, price and timing are agreed in a written scope. Do not include passwords or customer records in the enquiry form.' },
  { q: 'Do we need HubSpot implementation or ongoing admin support?', a: 'Implementation establishes or changes the operating model: pipelines, lifecycle stages, data migration, integrations and user adoption. Ongoing admin support maintains an agreed setup through record hygiene, permissions, reports and bounded configuration changes. If the existing setup is incomplete, review the outstanding decisions before choosing either scope.' },
  { q: 'How should a growing company choose a HubSpot implementation consultant?', a: 'Compare consultants on requirements discovery, portal and data assessment, configuration depth, migration controls, integration design, testing, training, documentation, production approval, and post-launch ownership. Ask them to make assumptions, exclusions, dependencies, acceptance checks, and licence requirements visible before implementation begins.' },
  { q: 'What happens in the first conversation?', a: 'Tell us which HubSpot products you use, the process that needs attention, and the systems connected to it. We discuss the outcome you need and identify what information is missing before estimating the work. Portal investigation and configuration are separate, scoped services.' },
  { q: 'How much does HubSpot implementation cost in Vancouver?', a: 'Implementation cost depends on the confirmed scope: pipelines, properties, workflows, reporting, migration, integrations, testing, training, and support. The current portal and requirements are reviewed first, then the work and estimate are documented before delivery starts.' },
  { q: 'Which HubSpot Hubs can a scope cover?', a: 'A scope may involve CRM, Sales Hub, Marketing Hub, Service Hub, Content Hub, or Operations Hub, subject to the licensed tier and confirmed requirements. We document platform fit before proposing implementation.' },
  { q: 'Do you work with HubSpot teams outside Vancouver?', a: 'Yes. We are based in Surrey, BC and most HubSpot work is done remotely, so we work with teams across Canada and the US. Ongoing help is described on our HubSpot admin support page.', link: { text: 'HubSpot admin support', href: '/hubspot-admin-support-canada-us' } },
  { q: 'Can you migrate us from Salesforce to HubSpot?', a: 'A Salesforce-to-HubSpot migration can be scoped when the source data and target requirements are understood. The plan covers backups, field mapping, test imports, validation, rollback, approval, and role-based training.' },
  { q: 'Can a consultant finish an existing HubSpot implementation?', a: 'Yes. An existing HubSpot build can be reviewed without automatically starting over. The first step is to inventory what is live, what is incomplete, which decisions remain open, and which risks could affect a pilot or production release. The next work package is then agreed in writing.' },
  { q: 'What should a HubSpot pilot test before production?', a: 'A useful pilot tests realistic records, user permissions, required fields, automation, alerts, ownership, handoffs, reports, integrations, exception paths, and acceptance criteria with representative users. Production release should follow recorded approval rather than a configuration-only check.' },
  { q: 'Can HubSpot support be divided into smaller work packages?', a: 'Where the work can be separated safely, it can be proposed as bounded work packages with the objective, dependencies, estimate, acceptance criteria, and approval boundary written before delivery. The engagement model is confirmed during discovery.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.emergent-logic.ca/hubspot-consultant-vancouver#webpage',
      url: 'https://www.emergent-logic.ca/hubspot-consultant-vancouver',
      name: 'HubSpot Consultant Vancouver',
      description: metadata.description,
      dateModified: '2026-10-26',
      isPartOf: { '@id': 'https://www.emergent-logic.ca/#website' },
      about: { '@id': 'https://www.emergent-logic.ca/hubspot-consultant-vancouver#service' },
    },
    {
      '@type': 'Service',
      '@id': 'https://www.emergent-logic.ca/hubspot-consultant-vancouver#service',
      name: 'HubSpot Consulting in Vancouver',
      serviceType: 'HubSpot CRM setup, cleanup, migration, automation, integration, reporting, and training consulting',
      provider: { '@id': 'https://www.emergent-logic.ca/#organization' },
      url: 'https://www.emergent-logic.ca/hubspot-consultant-vancouver',
      areaServed: [
        { '@type': 'City', name: 'Vancouver' },
        { '@type': 'AdministrativeArea', name: 'Metro Vancouver' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.emergent-logic.ca/hubspot-consultant-vancouver#faq',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function HubspotConsultantVancouver() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      
      <section className="overflow-hidden pt-32 pb-16 bg-gradient-to-br from-violet-900 via-indigo-900 to-purple-900">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Services', href: '/#services' },
            { label: 'HubSpot Consultant Vancouver', href: '/hubspot-consultant-vancouver' },
          ]} tone="dark" />
          <div className="flex items-center gap-2 text-violet-300 mb-4"><MapPin className="w-5 h-5 flex-shrink-0" /><span>Vancouver & Metro Vancouver</span></div>
          <h1 className="max-w-4xl break-words text-4xl font-bold leading-tight tracking-tight text-white mb-4 md:text-5xl lg:text-6xl">
            HubSpot consultant in Vancouver for setup, cleanup and automation
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-white mb-4 md:text-xl">
            Emergent Logic is a HubSpot consultant based in Surrey, BC, serving Vancouver and the Lower Mainland. We set up, clean up, migrate and run HubSpot for growing B2B teams: pipelines, workflows, lead routing, reporting and admin. We also work remotely with HubSpot teams across Canada and the US.
          </p>
          <p className="max-w-3xl text-lg leading-relaxed text-white/75 mb-8 md:text-xl">
            HubSpot should help your team see who owns each lead and what happens next. Emergent Logic helps Vancouver businesses configure HubSpot, clean up data and workflows, connect systems, and complete unfinished implementations.
          </p>
          <div className="flex max-w-3xl flex-col gap-4 sm:flex-row sm:flex-wrap">
            <TrackedCTA ctaName="Vancouver HubSpot Project Discussion" destination="calendly">
              <Button asChild size="lg" className="w-full bg-white text-violet-900 hover:bg-violet-100 sm:w-auto">
                <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">Discuss Your HubSpot Project <ArrowRight className="ml-2 h-5 w-5" /></a>
              </Button>
            </TrackedCTA>
            <TrackedCTA ctaName="Vancouver HubSpot Lead Audit" destination="/lead-follow-up-audit">
              <Button asChild size="lg" className="w-full border border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white sm:w-auto">
                <Link href="/lead-follow-up-audit">See the Free Lead Follow-Up Audit</Link>
              </Button>
            </TrackedCTA>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-white/65">Start with the process that needs attention. For a first look at your public enquiry and follow-up path, use the free audit.</p>
        </div>
      </section>

      <section className="border-b border-violet-100 bg-white py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="mb-3 text-sm font-semibold text-violet-700">Last reviewed October 26, 2026</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900">How should a Vancouver team choose a HubSpot implementation consultant?</h2>
          <p className="mb-6 text-lg leading-8 text-gray-700">Choose a consultant who can translate the operating process into lifecycle rules, ownership, pipelines, permissions, automation, reporting and documented acceptance checks. Platform familiarity matters, but the engagement should also control migration, integrations, testing, training, production approval and handoff.</p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              'Reviews the current portal, licences, data and unresolved decisions before proposing changes',
              'Documents assumptions, exclusions, dependencies and client responsibilities',
              'Tests representative records, workflows, permissions and exception paths',
              'Defines migration reconciliation, integration recovery and production approval',
              'Builds dashboards from agreed definitions and trustworthy source fields',
              'Leaves role-specific training, admin documentation and clear ownership',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 border border-violet-100 bg-violet-50/50 p-4">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-600" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">Questions to ask before you hire</h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Can they talk through your sales process, funnel stages, reporting needs and integration stack without looking anything up?</li>
                <li>Will they put scope and price in writing before build work begins?</li>
                <li>Is the person on the strategy call the same person working in your portal?</li>
                <li>Is written documentation a standard deliverable rather than an upsell?</li>
                <li>Will they tell you when Salesforce or Zoho would fit your business better than HubSpot?</li>
                <li>Do they understand Canadian operating context: Canadian-dollar subscriptions, PIPEDA-aligned consent and data handling, sales tax in quoting, and Canadian accounting integrations?</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">How to avoid a messy setup</h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Map how the business actually sells before anyone changes portal settings.</li>
                <li>Clean duplicates, missing fields and broken associations before migrating, not after.</li>
                <li>Train each role on its daily work in the portal, not on every feature.</li>
                <li>Choose the Hub and tier that match your sales motion; avoid buying Enterprise features nobody will use.</li>
                <li>Name an owner, internal or fractional, for new properties, workflow changes and adoption after launch.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-violet-100 bg-violet-50/50 py-12" aria-labelledby="hubspot-first-review">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 id="hubspot-first-review" className="mb-4 text-3xl font-bold text-gray-900">What should your first HubSpot review cover?</h2>
          <p className="mb-4 leading-relaxed text-gray-700">Start with one real process: how an enquiry becomes an assigned contact, a qualified opportunity and a visible next action. Identify the source field, owner, pipeline stage, workflow and report involved. That gives the review a concrete starting point.</p>
          <p className="mb-4 leading-relaxed text-gray-700">Bring your HubSpot edition, the Hubs you use, the teams affected and a list of connected systems. Configuration options depend on your licences and requirements. Access and any production changes are agreed separately; do not send passwords or customer records through the enquiry form.</p>
          <p className="leading-relaxed text-gray-700">If the core setup already works, read about ongoing <Link href="/hubspot-admin-support-canada-us" className="font-medium text-violet-700 hover:underline">HubSpot admin support</Link>. If qualification is the problem, use the <Link href="/blog/lead-scoring-model-crm-guide" className="font-medium text-violet-700 hover:underline">lead scoring guide</Link> to define the rules before adding automation.</p>
          <p className="mt-4 leading-relaxed text-gray-700">Based in Surrey? See our <Link href="/hubspot-consultant-surrey-bc" className="font-medium text-violet-700 hover:underline">HubSpot consultant in Surrey</Link> page. For the work areas and discovery approach, see our <Link href="/services/hubspot-consulting" className="font-medium text-violet-700 hover:underline">HubSpot consulting service</Link>. The review helps identify which parts of that service belong in your scope.</p>
        </div>
      </section>

      <section className="border-b border-violet-100 bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-violet-100 text-violet-700 hover:bg-violet-100">First decision</Badge>
            <h2 className="mb-4 text-3xl font-bold text-gray-900">What do you need HubSpot to do better?</h2>
            <p className="text-lg leading-8 text-gray-700">Start with the operating problem. A useful HubSpot scope should make the next step clear before any workflow, migration, or report is changed.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Make lead follow-up clear',
                description: 'Review how enquiries reach the CRM, who owns them, and what the team should do next.',
              },
              {
                title: 'Make data and automation easier to trust',
                description: 'Identify the lifecycle rules, duplicate records, workflow conditions, or reports that need attention.',
              },
              {
                title: 'Finish a setup or connect another system',
                description: 'Define what is already working, what is missing, and how the agreed changes will be tested and handed over.',
              },
            ].map((item) => (
              <Card key={item.title} className="border border-violet-100 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
           </div>
         </div>
       </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">HubSpot services for Vancouver businesses</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Card key={i} className="border-0 shadow-lg"><CardHeader><CardTitle className="text-lg">{service.title}</CardTitle></CardHeader><CardContent><p className="text-gray-600">{service.description}</p></CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Vancouver teams consider Emergent Logic for HubSpot</h2>
          <ul className="space-y-4 max-w-3xl mb-12">
            {reasons.map((reason, i) => (
              <li key={i} className="flex items-start gap-3"><CheckCircle className="w-6 h-6 text-violet-500 flex-shrink-0" /><span className="text-gray-700">{reason}</span></li>
            ))}
          </ul>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {hubs.map((hub, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                <hub.icon className="w-8 h-8 text-violet-600 mx-auto mb-2" />
                <div className="font-semibold text-gray-900">{hub.name}</div>
                <div className="text-sm text-gray-500">{hub.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceIllustration id="implementation-method-illustration" asset="emergent_logic_implementation_v01" alt="Illustrative implementation sequence showing operating decisions, configuration, testing and handoff documentation." caption="An illustrated implementation method: agree the decisions, build the scoped configuration, test it and hand over the operating documentation. This is a method illustration, not a client result or a HubSpot interface.">
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>Decide:</strong> agree the process, data ownership and acceptance criteria.</li>
          <li><strong>Build:</strong> configure the agreed records, permissions and workflows.</li>
          <li><strong>Test:</strong> check representative scenarios, exceptions and open issues.</li>
          <li><strong>Handoff:</strong> provide the documentation, training and support boundaries in the written scope.</li>
        </ol>
      </ServiceIllustration>

      <section id="finish-hubspot-rollout" className="border-y border-violet-100 bg-violet-50/60 py-16 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-white text-violet-700 hover:bg-white">Pilot-to-production framework</Badge>
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Already partway through a HubSpot rollout? Finish it without restarting by default.</h2>
            <p className="mb-4 text-lg text-gray-700">
              A partially built HubSpot portal needs a controlled review before it needs more configuration. The useful question is not “what else can HubSpot do?” It is “what must be true for this team to test, approve, and operate the system with confidence?”
            </p>
            <p className="text-sm font-medium text-violet-800">Pilot-to-production guidance for an existing HubSpot rollout.</p>
          </div>

          <ol className="mt-10 grid gap-0 border border-violet-200 bg-white lg:grid-cols-5">
            {rolloutGates.map((gate, index) => (
              <li key={gate.step} className={`p-6 ${index < rolloutGates.length - 1 ? 'border-b border-violet-100 lg:border-b-0 lg:border-r' : ''}`}>
                <span className="text-sm font-bold text-violet-600">{gate.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">{gate.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{gate.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">What a useful first review should produce</h3>
              <ul className="mt-5 space-y-3">
                {[
                  'A confirmed inventory of what is live, incomplete, duplicated, or undocumented',
                  'An open-decision and dependency register with clear owners',
                  'Pilot scenarios, acceptance criteria, and evidence requirements',
                  'A prioritized next work package with scope boundaries and an estimate',
                  'Production risks, rollback considerations, training needs, and handoff requirements',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l-4 border-violet-500 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">Need a second set of eyes on the build?</h3>
              <p className="mt-3 text-gray-600">Bring the current build register, unresolved decisions, and the outcome you need from the next release. Discovery is used to confirm fit and the information required for a responsible scope.</p>
              <TrackedCTA ctaName="Vancouver HubSpot Rollout Review Detail" destination="/hubspot-implementation#implementation-review">
                <Button asChild className="mt-6 bg-violet-700 text-white hover:bg-violet-800">
                  <Link href="/hubspot-implementation#implementation-review">Request a Rollout Review <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </TrackedCTA>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mb-10">
            <Badge className="mb-4 bg-violet-100 text-violet-700 hover:bg-violet-100">HubSpot cleanup signals</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">When HubSpot looks set up, but still leaks revenue</h2>
            <p className="text-lg text-gray-600 mb-4">
              An existing HubSpot setup may need targeted changes rather than a rebuild. Reviewing lifecycle rules, lead ownership, workflow logic, source tracking and reporting helps establish which work is actually needed.
            </p>
            <p className="text-lg text-gray-600">
              Before we add more automation, we look for the points where the system stops giving the team a clear next step.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {leakSignals.map((item, i) => (
              <Card key={i} className="border border-violet-100 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-violet-50/60 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-white text-violet-700 hover:bg-white">Example output</Badge>
            <h2 className="mb-4 text-3xl font-bold text-gray-900">What a useful HubSpot findings report can look like</h2>
            <p className="text-sm font-semibold text-violet-800">Illustrative example using fictional conditions. Not a client result or a completed portal audit.</p>
            <p className="mt-3 text-gray-700">Example: <Link href="/case-studies/hubspot-email-health-b2b-equipment" className="font-medium text-violet-700 hover:underline">an anonymised HubSpot email-health engagement</Link>.</p>
          </div>
          <div className="mt-8 overflow-x-auto border border-violet-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-violet-100 text-violet-950">
                <tr>
                  <th className="p-4 font-semibold">Example condition</th>
                  <th className="p-4 font-semibold">Why it matters</th>
                  <th className="p-4 font-semibold">Proposed next action</th>
                  <th className="p-4 font-semibold">Example acceptance check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100 text-gray-700">
                {[
                  {
                    condition: 'An enquiry has a source but no assigned owner',
                    impact: 'The team cannot see who should follow up',
                    action: 'Agree ownership and a fallback route before configuring assignment',
                    check: 'An approved test record reaches the expected owner and a visible next action',
                  },
                  {
                    condition: 'A nurture rule lacks a documented exclusion condition',
                    impact: 'A contact could enter an unsuitable follow-up path',
                    action: 'Define enrollment, exclusion, and exit rules with the campaign owner',
                    check: 'Approved eligible and excluded test scenarios follow the agreed paths without sending live email',
                  },
                  {
                    condition: 'An integration failure is visible only in a technical log',
                    impact: 'An exception may remain unresolved',
                    action: 'Define the exception owner and retry or reconciliation procedure',
                    check: 'A controlled failure is visible to the responsible person and resolves without creating duplicate records',
                  },
                ].map((row) => (
                  <tr key={row.condition}>
                    <td className="p-4 align-top font-medium text-gray-900">{row.condition}</td>
                    <td className="p-4 align-top">{row.impact}</td>
                    <td className="p-4 align-top">{row.action}</td>
                    <td className="p-4 align-top">{row.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Not sure if HubSpot is right?</h2>
          <p className="text-gray-600 mb-4">Considering GoHighLevel instead? See <Link href="/gohighlevel-consultant-vancouver" className="text-violet-600 hover:underline">GoHighLevel consulting in Vancouver</Link>.</p>
          <p className="text-gray-600 mb-4">Need broader CRM help before choosing a platform? See our <Link href="/crm-consultant-vancouver" className="text-violet-600 hover:underline">CRM consultant Vancouver</Link> page for cleanup, routing, reporting, and integration support.</p>
          <p className="text-gray-600 mb-4">For a reusable implementation control model, review the <Link href="/crm-implementation-method" className="text-violet-600 hover:underline">CRM implementation method</Link> covering decisions, testing, acceptance, release, and handoff.</p>
          <p className="text-gray-600 mb-4">Moving from spreadsheets? Use the <Link href="/blog/excel-to-crm-migration-repeat-order-businesses" className="text-violet-600 hover:underline">Excel-to-CRM migration checklist and free workbook</Link> to map customers, products, order cadence, ownership, and follow-up before choosing a platform.</p>
          <p className="text-gray-600 mb-4">Compare platform fit: <Link href="/blog/salesforce-vs-hubspot-vs-zoho-canada-2026" className="text-violet-600 hover:underline">Salesforce vs HubSpot for a mid-sized Canadian company, including where Zoho fits</Link>.</p>
          <p className="text-gray-600 mb-4">Learn how automation transforms your pipeline: <Link href="/blog/what-is-marketing-automation-small-business" className="text-violet-600 hover:underline">What is Marketing Automation and Does Your Business Need It?</Link></p>
          <p className="mt-4 text-gray-600">Need email and call notes connected to the CRM? See the <Link href="/solutions/email-and-call-notes-to-crm" className="text-violet-600 hover:underline">email and call notes workflow</Link>.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-gray-900">HubSpot Consulting FAQ — Vancouver, BC</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (<Card key={faq.q} className="border-0 shadow-lg"><CardHeader><CardTitle className="text-lg">{faq.q}</CardTitle></CardHeader><CardContent><p className="text-gray-600">{faq.link ? <>{faq.a.split(faq.link.text)[0]}<Link href={faq.link.href} className="font-medium text-violet-700 hover:underline">{faq.link.text}</Link>{faq.a.split(faq.link.text)[1]}</> : faq.a}</p></CardContent></Card>))}
            </div>
          </div>
        </div>
      </section>

      <WhoYouWorkWith />

      <section className="py-16 bg-gradient-to-br from-violet-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started with HubSpot?</h2>
          <p className="text-xl text-white/80 mb-8">Book a 30-minute CRM consultation to review the current portal, the operating problem, and the information needed for a practical scope.</p>
          <TrackedCTA ctaName="Vancouver HubSpot Final Project Discussion" destination="calendly">
            <Button asChild size="lg" className="bg-white text-violet-900 hover:bg-violet-100">
              <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">Discuss Your HubSpot Project <ArrowRight className="ml-2 h-5 w-5" /></a>
            </Button>
          </TrackedCTA>
        </div>
      </section>

      <Footer />
      <CookieConsent />
    </main>
  );
}
