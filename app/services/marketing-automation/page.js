import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import TrackedCTA from '@/components/TrackedCTA';
import ServiceIllustration from '@/components/ServiceIllustration';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Target, Mail, BarChart3, Workflow, Filter, Send, Clock, DollarSign, Check, AlertTriangle, Zap, Database } from 'lucide-react';

export const metadata = {
  title: { absolute: 'Marketing Automation Services & Consultants in Canada' },
  description: 'Marketing automation wired to your CRM: lead capture, scoring, nurture emails and sales handoff, built in HubSpot, Salesforce, Zoho or GoHighLevel.',
  alternates: { canonical: 'https://www.emergent-logic.ca/services/marketing-automation' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Marketing Automation Services & Consultants in Canada',
    description: 'Marketing automation wired to your CRM: lead capture, scoring, nurture emails and sales handoff, built in HubSpot, Salesforce, Zoho or GoHighLevel.',
    url: 'https://www.emergent-logic.ca/services/marketing-automation',
    images: [{ url: 'https://www.emergent-logic.ca/og-image.png', width: 1200, height: 630 }],
  },
};

const readinessSignals = [
  {
    title: 'Lifecycle stages are trustworthy',
    desc: 'Leads, MQLs, SQLs, opportunities, and customers are clearly defined and consistently updated. If this field is messy, nurture logic and handoff rules will misfire.',
  },
  {
    title: 'Owners and routing rules are current',
    desc: 'Every meaningful lead has the right owner, territory, segment, and next step. Automation should route work to a person, not a dead queue or inactive user.',
  },
  {
    title: 'Source and campaign data is captured',
    desc: 'UTMs, original source, campaign attribution, and form context are preserved before automation starts. Without this, reports show activity without revenue clarity.',
  },
  {
    title: 'Sales agrees with the handoff rules',
    desc: 'Marketing and sales need the same definition of “ready.” Otherwise automation creates alerts that reps ignore and reports leadership cannot trust.',
  },
];

const firstWorkflowChecks = [
  {
    step: '01',
    title: 'Choose one revenue-critical path',
    desc: 'Start with a repeated path where delay or inconsistency matters, such as a website inquiry, consultation request, referral, renewal, or handoff. A bounded first workflow is easier to test and improve than automating the entire funnel at once.',
  },
  {
    step: '02',
    title: 'Name the trigger, owner, and next action',
    desc: 'Document what starts the workflow, which records qualify, who owns the response, what should happen next, and when an exception needs human review. These decisions should exist before a platform is configured.',
  },
  {
    step: '03',
    title: 'Define success and failure evidence',
    desc: 'Decide which events prove that the workflow ran, the inquiry reached the CRM, an owner accepted it, and a meaningful follow-up occurred. Also define the alerts or reports that expose failures instead of leaving them silent.',
  },
  {
    step: '04',
    title: 'Test before expanding',
    desc: 'Use approved test records to verify enrollment, suppression, routing, notifications, reporting, and exception paths. Expand only after the first workflow behaves as expected and the team can operate it.',
  },
];

const measurementChain = [
  {
    stage: 'Inquiry captured',
    evidence: 'Successful form or booking event, original source, campaign context, consent status, and CRM record ID.',
  },
  {
    stage: 'Ownership accepted',
    evidence: 'Assigned owner, assignment time, next action, due time, and a visible exception when routing fails.',
  },
  {
    stage: 'Human follow-up started',
    evidence: 'First relevant call, email, meeting, or disposition recorded against the same contact or company.',
  },
  {
    stage: 'Opportunity qualified',
    evidence: 'Agreed qualification stage, reason, value range when available, and the next decision recorded in the CRM.',
  },
  {
    stage: 'Revenue outcome recorded',
    evidence: 'Closed outcome, recorded value, and the documented attribution model used to interpret the result.',
  },
];

const faqs = [
  {
    q: 'Do I need a CRM in place before we start?',
    a: 'This service assumes a CRM with usable contact data, lifecycle definitions, ownership, and consent rules. If the foundation is not ready, the first scope may be a focused CRM cleanup or implementation instead.',
  },
  {
    q: 'Which CRMs can you build automation in?',
    a: 'HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other CRMs. The approach depends on the licensed products, permissions, data model, and confirmed workflow requirements.',
    node: <>HubSpot, <Link href="/services/gohighlevel-implementation" className="text-purple-700 underline hover:text-purple-900">GoHighLevel</Link>, Salesforce, <Link href="/services/zoho-crm-implementation" className="text-purple-700 underline hover:text-purple-900">Zoho CRM</Link>, <Link href="/services/odoo-implementation" className="text-purple-700 underline hover:text-purple-900">Odoo</Link> and other CRMs. The approach depends on the licensed products, permissions, data model, and confirmed workflow requirements.</>,
  },
  {
    q: 'Do you work with teams in Vancouver and across Canada?',
    a: 'Yes. Emergent Logic is based in Surrey, BC and works with teams in Greater Vancouver and the Lower Mainland, and remotely with businesses across Canada and the US. Local teams can also read the CRM consultant Vancouver guide.',
    node: <>Yes. Emergent Logic is based in Surrey, BC and works with teams in Greater Vancouver and the Lower Mainland, and remotely with businesses across Canada and the US. Local teams can also read the <Link href="/crm-consultant-vancouver" className="text-purple-700 underline hover:text-purple-900">CRM consultant Vancouver guide</Link>.</>,
  },
  {
    q: 'Is Emergent Logic a marketing automation agency?',
    a: 'Emergent Logic is a CRM and marketing automation consultancy rather than a full-service marketing agency: we build the CRM workflows, scoring, routing and attribution that campaigns run on. This service focuses on the operating system underneath campaigns: segmentation, scoring, attribution, routing, and CRM workflow logic. Campaign execution can be scoped separately or handled by an existing marketing team.',
  },
  {
    q: 'What should a small or growing business automate first?',
    a: 'Start with one repeated, revenue-relevant path that has a clear trigger, owner, next action, and measurable failure mode. A website inquiry or consultation request is often easier to test than a large multi-channel nurture program. Confirm the data, consent, routing, and acceptance checks before expanding.',
  },
  {
    q: 'How much do marketing automation consulting services cost in Canada?',
    a: 'Cost depends on the number of workflows, platforms, integrations, data quality, copy requirements, consent rules, testing, training, and support. Emergent Logic confirms the included work, dependencies, exclusions, acceptance checks, and commercial terms in a written proposal after discovery.',
  },
  {
    q: 'How do we know whether marketing automation is producing qualified inquiries?',
    a: 'Track one chain from source and successful inquiry capture through CRM ownership, first human follow-up, qualification, and the recorded opportunity outcome. Activity counts alone do not prove demand or revenue. The measurement plan should define each event, owner, source, and known attribution limit before launch.',
  },
  {
    q: 'Can email copy be included?',
    a: 'Yes. Nurture and sales-assist copy can be included when subject-matter input, consent rules, review ownership, and the approval process are defined in the written scope.',
  },
  {
    q: 'What about paid ads and SEO?',
    a: 'This engagement focuses on the CRM and measurement infrastructure underneath campaigns, including UTM capture, attribution, conversion tracking, and lead routing. Campaign management is a separate scope.',
  },
  {
    q: 'When should we expect measurable results?',
    a: 'Lead-response time and workflow completion can be measured soon after launch. Pipeline and revenue impact depends on traffic quality, sales-cycle length, list size, offer, and team adoption, so baselines and review windows are agreed before claims are made.',
  },
  {
    q: 'Is this a substitute for hiring a marketer?',
    a: 'No. The service builds and improves the automation system. The business still needs an owner for campaign planning, content, offers, and performance decisions.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.emergent-logic.ca/services/marketing-automation#webpage',
      url: 'https://www.emergent-logic.ca/services/marketing-automation',
      name: 'Marketing Automation Services Canada',
      description: metadata.description,
      dateModified: '2026-11-26',
      isPartOf: { '@id': 'https://www.emergent-logic.ca/#website' },
      about: { '@id': 'https://www.emergent-logic.ca/services/marketing-automation#service' },
    },
    {
      '@type': 'Service',
      '@id': 'https://www.emergent-logic.ca/services/marketing-automation#service',
      name: 'CRM Marketing Automation Services',
      serviceType: 'Marketing automation strategy, CRM workflows, lead scoring, nurture, attribution, and sales handoff consulting',
      provider: { '@id': 'https://www.emergent-logic.ca/#organization' },
      url: 'https://www.emergent-logic.ca/services/marketing-automation',
      areaServed: { '@type': 'Country', name: 'Canada' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.emergent-logic.ca/services/marketing-automation#faq',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function MarketingAutomation() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-purple-900 via-violet-900 to-fuchsia-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-purple-300 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link> / <Link href="/#services" className="hover:text-white">Services</Link> / <span className="text-white">Marketing Automation</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-medium mb-4">Supporting service</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Marketing Automation Services for Canadian Teams
          </h1>
          <p className="text-lg text-white/90 mb-6 max-w-3xl">
            Emergent Logic is a marketing automation consultant based in Surrey, BC. We build lead capture, lead scoring, nurture emails, routing and sales handoff inside the CRM you already use — HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo or another CRM — for B2B teams across Canada and the US, then document it so your team can run it.
          </p>
          <p className="text-xl text-white/80 mb-8 max-w-3xl">
            Connect lead scoring, nurture sequences, campaign attribution, and sales handoff to your CRM with clear ownership, documented testing, and human review for high-impact actions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <TrackedCTA ctaName="Free CRM Workflow Assessment - Marketing Automation Hero" destination="lead-follow-up-audit">
              <Link href="/lead-follow-up-audit">
                <Button size="lg" className="bg-white text-purple-900 hover:bg-purple-100 font-semibold px-8">
                  Free CRM Workflow Assessment <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </TrackedCTA>
            <TrackedCTA ctaName="Book a CRM Consultation - Marketing Automation Hero Secondary" destination="calendly">
              <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-transparent border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-8">
                  Book a CRM Consultation
                </Button>
              </a>
            </TrackedCTA>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-white/70 text-sm">
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-300" /> Scope-based delivery plan</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-300" /> Clear scope before build</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-300" /> CRM-native automation</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-300" /> Attribution requirements mapped</div>
          </div>
        </div>
      </section>

      <section className="border-b border-purple-100 bg-white py-8"><div className="container mx-auto max-w-4xl px-4"><p className="leading-7 text-gray-600">For a HighLevel-specific setup or repair, review <Link href="/services/gohighlevel-implementation" className="font-semibold text-purple-700 hover:underline">GoHighLevel implementation and automation support</Link>. The platform-neutral CRM and measurement approach below remains the starting point for other systems.</p></div></section>

      {/* CRM-first positioning callout */}
      <section className="py-12 bg-purple-50 border-b border-purple-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <p className="mb-4 text-sm font-semibold text-purple-700">Reviewed November 26, 2026</p>
          <div className="flex items-start gap-4">
            <Database className="w-8 h-8 text-purple-700 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-purple-900 mb-2">Why does marketing automation depend on the CRM underneath it?</h2>
              <p className="text-purple-900/80">
                If your contacts are duplicated, lifecycle stages are inconsistent, or the sales process is not mapped, automating on top of the CRM can amplify the problem. We start by checking that foundation and may recommend a <Link href="/services/crm-cleanup" className="underline font-medium">CRM Cleanup</Link> or <Link href="/services/crm-implementation" className="underline font-medium">CRM Implementation</Link> before workflow buildout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-purple-100 bg-white py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">What does a marketing automation agency or consultant actually implement?</h2>
          <p className="mb-4 text-lg text-gray-700">A marketing automation implementation connects consented lead capture, segmentation, lifecycle rules, scoring, nurture, ownership, routing, attribution, exception handling and sales follow-up inside a trusted CRM. The output should be a tested operating workflow with named owners and measurable handoffs, not simply more scheduled email.</p>
          <p className="text-gray-600">Emergent Logic focuses on this CRM and workflow layer. Media buying, ongoing campaign management and content production are separate services or remain with the client&apos;s existing marketing team. Teams seeking vendor-neutral local guidance can use the <Link href="/crm-consultant-vancouver" className="font-medium text-purple-700 hover:underline">CRM consultant Vancouver guide</Link>.</p>
        </div>
      </section>

      <section className="border-b border-purple-100 bg-purple-50 py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-purple-700">Before you buy or build</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">What should you automate first?</h2>
          <p className="mb-8 text-lg text-gray-700">
            The best first automation is a repeated, revenue-relevant workflow with a clear trigger, owner, next action, and measurable failure mode. Start with one path, prove that the data and handoff work, and then expand. This avoids paying to automate a process the team has not agreed how to operate.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {firstWorkflowChecks.map((item) => (
              <div key={item.step} className="rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
                <p className="mb-2 text-sm font-semibold text-purple-700">STEP {item.step}</p>
                <h3 className="mb-2 text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-600">
            If you are still deciding whether the foundation is ready, use the <Link href="/blog/what-is-marketing-automation-small-business" className="font-medium text-purple-700 hover:underline">small-business marketing automation guide</Link> and the <Link href="/lead-follow-up-audit" className="font-medium text-purple-700 hover:underline">five-point lead follow-up audit</Link> before choosing a larger scope.
          </p>
        </div>
      </section>

      {/* Automation readiness */}
      <ServiceIllustration id="lead-handoff-illustration" asset="emergent_logic_handoff_v01" alt="Illustration of an enquiry moving to a CRM record, an assigned owner and a next action, with a separate review path." caption="Illustrative lead handoff: capture the enquiry, create or update the record, assign an owner and record the next action. An unresolved case needs a visible review path. This example shows a process, not a client result or a promise of revenue.">
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>Enquiry:</strong> preserve the request and its source.</li>
          <li><strong>Record:</strong> create or update the correct CRM record using the agreed matching rules.</li>
          <li><strong>Owner:</strong> assign responsibility for the response.</li>
          <li><strong>Next action:</strong> record what should happen next and when.</li>
        </ol>
        <p><strong>Review:</strong> route unresolved ownership or data issues to a named person. A captured enquiry is not automatically a qualified opportunity.</p>
      </ServiceIllustration>

      <section className="py-20 bg-white border-y border-purple-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm font-medium mb-4">
            <Zap className="w-4 h-4" /> Automation readiness
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How do you know a CRM is ready for automation?
          </h2>
          <p className="text-lg text-gray-600 mb-5">
            A marketing automation problem may begin in the CRM rather than the email itself. Workflow decisions depend on reliable contact data, lifecycle stages, ownership, source fields, and deal context.
          </p>
          <p className="text-lg text-gray-600 mb-8">
            This is why our marketing automation projects start with a practical readiness check. If the foundation is clean, we build. If it is not, we recommend a focused <Link href="/services/crm-cleanup" className="text-purple-700 hover:underline font-medium">CRM cleanup</Link> first, or a cleaner <Link href="/services/crm-implementation" className="text-purple-700 hover:underline font-medium">CRM implementation</Link> if the existing setup cannot support the funnel.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {readinessSignals.map((item, i) => (
              <div key={i} className="rounded-2xl border border-purple-100 bg-gradient-to-br from-white to-purple-50 p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-purple-100 bg-white py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-purple-700">Measurement plan</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">How marketing automation connects inquiries to revenue</h2>
          <p className="mb-8 text-lg text-gray-700">
            Marketing automation becomes commercially useful when one inquiry can be followed from its source to a CRM owner, a human response, a qualification decision, and an eventual outcome. Page views, sends, opens, and workflow enrollments are diagnostic signals; they are not qualified-lead or revenue evidence by themselves.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full border-collapse bg-white text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border-b border-gray-200 px-5 py-4 font-semibold text-gray-900">Stage</th>
                  <th className="border-b border-gray-200 px-5 py-4 font-semibold text-gray-900">Evidence to preserve</th>
                </tr>
              </thead>
              <tbody>
                {measurementChain.map((item) => (
                  <tr key={item.stage}>
                    <th scope="row" className="border-b border-gray-100 px-5 py-4 align-top font-semibold text-gray-900">{item.stage}</th>
                    <td className="border-b border-gray-100 px-5 py-4 text-gray-600">{item.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-gray-600">
            For the intake portion of this chain, review <Link href="/website-leads-to-crm-implementation" className="font-medium text-purple-700 hover:underline">website leads to CRM implementation</Link>. The written scope defines which events, CRM fields, reports, and review windows are included.
          </p>
        </div>
      </section>

      {/* What Is Marketing Automation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">What do CRM marketing automation services include?</h2>
          <p className="text-lg text-gray-600 mb-4">
            Marketing automation is a system of rules, sequences, and triggers that helps a team manage follow-up consistently. It should support the sales process without hiding ownership, consent, exceptions, or decisions that still need human review.
          </p>
          <p className="text-lg text-gray-600 mb-4">
            For many growing Canadian businesses, the CRM is the source of truth — HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo or another CRM — and its automation tools, plus approved integrations, carry out the workflows. That keeps contact history, deal context, campaign sources, and handoff status connected.
          </p>
          <p className="text-lg text-gray-600">
            A written scope can cover lead scoring, nurture sequences, source capture, attribution definitions, routing, handoff, exception reporting, and documentation. The exact build depends on the CRM, licensed features, data quality, consent requirements, and the operating process your team approves.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What are the four parts of a marketing automation system?</h2>
          <p className="text-lg text-gray-600 mb-8">
            The automation framework covers four foundational systems. A scope may include all four or focus on the one or two creating the largest operational gap.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, title: 'Lead Scoring', desc: 'A fit-and-engagement model based on approved lifecycle definitions and available evidence. Demographics, firmographics, page visits, email engagement, and intent signals can be weighted when the underlying data supports them.' },
              { icon: Mail, title: 'Email Nurture Sequences', desc: 'Multi-step, branching email flows that warm leads between calls. Educational content, social proof, objection handling, and re-engagement — all triggered by behaviour and timed around your sales cycle.' },
              { icon: BarChart3, title: 'Campaign Attribution', desc: 'First-touch, last-touch, and multi-touch models that answer "which campaigns drove revenue?" UTM strategy, deal source tracking, and dashboards that connect marketing spend to closed-won.' },
              { icon: Workflow, title: 'Lead Handoff Workflows', desc: 'Lead routing, ownership rules, SLA monitoring, stage transitions, and exception views help time-sensitive leads reach the right owner with the agreed context.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border shadow-sm">
                <item.icon className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why does marketing automation break?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Automation becomes harder to operate when lifecycle stages, ownership, source data, and exception paths are not defined first.
          </p>
          <div className="space-y-4">
            {[
              { title: 'Automation built on an uncontrolled CRM', desc: 'Inconsistent lifecycle stages, duplicate contacts, and missing lead sources can affect enrollment, routing, and reporting. Review the fields each workflow depends on before activation.' },
              { title: 'Volume over relevance', desc: 'Higher send volume increases the need for clear consent, segmentation, suppression, and sender-reputation controls. A large list is not evidence that every record should enter the same workflow.' },
              { title: 'No scoring threshold for handoff', desc: 'A handoff can trigger before required fields are complete, or fail to trigger because no approved threshold exists. Define the conditions, owner, next step, and exception path before activation.' },
              { title: 'No attribution model', desc: 'Marketing and sales reports can use different source and revenue definitions. Document the model, available inputs, and known limits before using attribution to guide a decision.' },
              { title: 'No re-engagement plan', desc: 'Some consented leads are not ready for a sales conversation when they first enter the CRM. Define whether they should be suppressed, nurtured, reviewed, or returned to a human owner.' },
              { title: 'No operating review', desc: 'Automation is not a one-time build. Test sequences and exception paths, review scoring against agreed criteria, and update workflows when the underlying process changes.' },
            ].map((item, i) => (
              <div key={i} className="bg-red-50 border border-red-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What is included in a marketing automation engagement?</h2>
          <p className="text-lg text-gray-600 mb-8">
            A marketing automation engagement can cover the full path from contact data to sales handoff, or focus on the highest-priority system boundary first.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Filter, title: 'Lead Scoring Model', desc: 'Fit and engagement scoring tied to your ideal customer profile, with thresholds for marketing-qualified and sales-qualified leads. Built natively in the CRM you use — HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo or another CRM — within its licensed features.' },
              { icon: Send, title: 'Nurture Sequences', desc: 'Welcome, educational nurture, sales-assist, re-engagement, or onboarding sequences can be written, segmented, reviewed, and tested when included in the scope.' },
              { icon: Workflow, title: 'Routing & Handoff Workflows', desc: 'Lead assignment by territory, account size, or product interest, with agreed SLA timers, escalation paths, notifications, and exception handling.' },
              { icon: BarChart3, title: 'Attribution Setup', desc: 'UTM strategy, source tracking, attribution definitions, and reporting dashboards with documented sources, assumptions, and known limitations.' },
              { icon: Mail, title: 'Email Templates & Sequences', desc: 'Sales-assist email templates and meeting-booking flows configured for the approved brand, consent model, review process, and measurement plan.' },
              { icon: Target, title: 'Segmentation & Lists', desc: 'List architecture, suppression rules, consent handling, and re-engagement segments designed to support relevance and sender-reputation controls.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border shadow-sm">
                <item.icon className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How does a marketing automation project run?</h2>
          <p className="text-lg text-gray-600 mb-8">
            A three-phase operating model keeps workflow decisions, production activation, and handoff reviewable.
          </p>
          <div className="space-y-8">
            {[
              { step: '01', title: 'CRM Health Check & Strategy', desc: 'We review the agreed CRM data, existing automation, and funnel from first touch to closed-won. If the foundation is not ready, we flag it before build work. The output is a prioritized workflow and measurement plan.' },
              { step: '02', title: 'Controlled Build', desc: 'Approved scoring, nurture, routing, handoff, and attribution components are configured in reviewable steps. Test records and agreed acceptance checks are used before production activation.' },
              { step: '03', title: 'Launch, Verify & Hand Over', desc: 'Approved workflows are launched with monitoring, exception checks, documentation, and training defined in the proposal. Any ongoing tuning period is confirmed in the written scope.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How are scope, timing and cost confirmed?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Scope, dependencies, approval boundaries, and commercial terms are confirmed in writing before work starts.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <Clock className="w-10 h-10 text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Timing After Discovery</h3>
              <p className="text-gray-600">The delivery plan is confirmed after lifecycle rules, data, copy, consent, platform access, testing, and approval requirements are understood.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <DollarSign className="w-10 h-10 text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Written Commercial Proposal</h3>
              <p className="text-gray-600">The proposal confirms which workflows, reports, copy, integrations, testing, handoff, and support are included before work begins.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why choose a CRM-first marketing automation consultant?</h2>
          <p className="text-lg text-gray-600 mb-8">
            We approach marketing automation as a CRM operating-system project: define the data, ownership, consent, handoff, measurement, and exception rules before activating workflows.
          </p>
          <div className="space-y-3">
            {[
              'CRM treated as the source of truth, with each approved integration and system boundary documented',
              'Lead scoring designed around approved lifecycle definitions and available evidence, not a generic template',
              'Sales and marketing alignment supported by agreed handoff thresholds, ownership, and SLA reporting',
              'Attribution reporting with documented sources, definitions, and known limitations',
              'HubSpot, GoHighLevel, Salesforce, Zoho CRM, Odoo and other CRM options assessed against licensed features and operating requirements',
              'Post-launch tuning included only when defined in the written scope',
              'Based in Surrey, BC — serving Greater Vancouver and businesses across Canada',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border">
                <h3 className="font-bold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.node || item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Reading */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Related Reading</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/blog/excel-to-crm-migration-repeat-order-businesses" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-purple-700">Excel-to-CRM Migration Checklist and Workbook</p>
              <p className="text-gray-600 text-sm">Use the free seven-sheet workbook to map customer, field, duplicate, test-import, reorder, ownership, and acceptance rules before automating the next action.</p>
            </Link>
            <Link href="/blog/marketing-automation-needs-crm-cleanup" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Why Marketing Automation Fails Without Cleanup First</p>
              <p className="text-gray-600 text-sm">Automation multiplies whatever is already there. How to know whether your CRM is automation-ready.</p>
            </Link>
            <Link href="/case-studies/lead-routing-mql-sql-handoff-cleanup" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Lead Routing Implementation Pattern</p>
              <p className="text-gray-600 text-sm">A practical MQL-to-SQL handoff pattern for lifecycle stages, owners, and exception dashboards.</p>
            </Link>
            <Link href="/solutions/email-and-call-notes-to-crm" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Email and Call Notes to CRM</p>
              <p className="text-gray-600 text-sm">A small-business workflow for creating contacts and preserving approved conversation notes.</p>
            </Link>
            <Link href="/blog/why-hubspot-workflows-break" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Why HubSpot Workflows Break</p>
              <p className="text-gray-600 text-sm">Workflow behaviour becomes unpredictable when lifecycle stages, owners, and enrollment rules are unclear.</p>
            </Link>
            <Link href="/blog/crm-consultant-vs-implementation-partner-canada" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">CRM Consultant vs Implementation Partner</p>
              <p className="text-gray-600 text-sm">The two roles explained, and why the cleanest engagements combine both.</p>
            </Link>
            <Link href="/resources/crm-integration-platform-selection-workbook" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">CRM Integration Platform Selection Workbook</p>
              <p className="text-gray-600 text-sm">Score the workflow, compare integration approaches, and document ownership, exceptions, testing, and handoff.</p>
            </Link>
            <Link href="/crm-consultant-vancouver" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">CRM Consultant Vancouver</p>
              <p className="text-gray-600 text-sm">Vendor-neutral CRM selection, implementation, cleanup, reporting, and follow-up guidance for Vancouver teams.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Related Services and Resources</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/services/crm-implementation" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">CRM Implementation</p>
              <p className="text-gray-600 text-sm">The foundation underneath every automation</p>
            </Link>
            <Link href="/blog/lead-scoring-model-crm-guide" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Lead Scoring Guide</p>
              <p className="text-gray-600 text-sm">Step-by-step playbook (Part 1)</p>
            </Link>
            <Link href="/blog/email-nurture-sequences-crm-automation" className="block bg-gray-50 border rounded-xl p-4 hover:shadow-md transition-shadow">
              <p className="font-medium text-violet-600">Nurture Sequences</p>
              <p className="text-gray-600 text-sm">3-phase, 8-email framework (Part 2)</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-fuchsia-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Build Marketing Automation Your Team Can Operate</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Start with a free five-point review of one lead-capture or follow-up path. If the evidence supports a deeper automation project, book a consultation to confirm the systems, requirements, and responsible next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TrackedCTA ctaName="Free CRM Workflow Assessment - Marketing Automation Footer" destination="lead-follow-up-audit">
              <Link href="/lead-follow-up-audit">
                <Button size="lg" className="bg-white text-purple-900 hover:bg-purple-100 font-semibold px-8">
                  Free CRM Workflow Assessment <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </TrackedCTA>
            <TrackedCTA ctaName="Book a CRM Consultation - Marketing Automation Footer Secondary" destination="calendly">
              <a href="https://calendly.com/emergent-logic/30min" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-transparent border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-8">
                  Book a CRM Consultation
                </Button>
              </a>
            </TrackedCTA>
          </div>
          <p className="text-white/60 text-sm mt-6">Prefer email? <Link href="/contact" className="underline hover:text-white">Send us a message</Link>. Requests are reviewed on business days.</p>
        </div>
      </section>

      <Footer />
      <CookieConsent />
    </main>
  );
}
