import Link from 'next/link';
import { notFound } from 'next/navigation';
import pool from '@/lib/db';
import Navbar from '@/components/Navbar';
import ContactForm from '@/components/ContactForm';
import { connection } from 'next/server';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const capabilities = [
  ['Architecture & Assessment', 'A complete review of workloads, architecture, risks, and optimization opportunities.'],
  ['Implementation & Migration', 'A structured delivery plan with automation, testing, rollback, and phased rollout.'],
  ['Security & Governance', 'Built-in compliance, identity controls, monitoring, and policy guardrails.'],
  ['Managed Ongoing Support', 'Continuous operations, SLA-driven support, reporting, and improvement reviews.'],
];

const processSteps = [
  ['01', 'Discover', 'We assess your environment, objectives, and constraints.'],
  ['02', 'Design', 'We define an outcome-led architecture and delivery roadmap.'],
  ['03', 'Deliver', 'We implement, test, document, and transfer knowledge.'],
  ['04', 'Optimize', 'We monitor performance and continuously improve results.'],
];

const serviceDetails = {
  'Cloud Service': {
    usage: [
      'Migrate applications and infrastructure from on-premises or one cloud to AWS, Azure, or Google Cloud.',
      'Modernize applications with scalable cloud-native and container-based architectures.',
      'Create governed landing zones for new teams, workloads, acquisitions, and global expansion.',
    ],
    capabilities: [
      ['Cloud strategy & readiness', 'Workload assessment, TCO analysis, migration planning, and platform selection.'],
      ['Landing zones & governance', 'Account structures, network design, policy, tagging, logging, and cost controls.'],
      ['Migration & modernization', 'Rehost, refactor, replatform, Kubernetes, and infrastructure automation.'],
      ['Cloud operations', 'Monitoring, reliability engineering, incident response, patching, and optimization.'],
    ],
    outcomes: [
      'Lower infrastructure overhead',
      'Faster application delivery',
      'Improved resilience and scaling',
      'Greater governance and visibility',
    ],
  },
  'IT Infrastructure': {
    usage: [
      'Consolidate aging server, storage, and network estates into a simpler hybrid environment.',
      'Build highly available infrastructure for branch offices, data centers, and remote teams.',
      'Support critical applications with predictable performance and a lifecycle roadmap.',
    ],
    capabilities: [
      ['Assessment & design', 'Application dependencies, capacity, availability, security, and lifecycle planning.'],
      ['Compute & virtualization', 'VMware, Nutanix, hyperconverged, server, and workload consolidation solutions.'],
      ['Storage & networking', 'Enterprise storage, switching, SD-WAN, WAN optimization, and segmentation.'],
      ['Operations & lifecycle', 'Procurement support, deployment, monitoring, maintenance, and refresh planning.'],
    ],
    outcomes: [
      'More predictable performance',
      'Reduced hardware sprawl',
      'Better availability',
      'Simplified operations',
    ],
  },
  'Backup & Disaster Recovery': {
    usage: [
      'Protect files, databases, virtual machines, SaaS data, and multi-cloud workloads.',
      'Define recovery objectives for a ransomware incident, outage, corruption, or regional disruption.',
      'Replace unsupported or difficult-to-manage tape and secondary-site backup processes.',
    ],
    capabilities: [
      ['Data protection assessment', 'Discovery, backup coverage, encryption, retention, and compliance gaps.'],
      ['Backup architecture', 'Policy-based backup across on-premises, cloud, SaaS, and hybrid environments.'],
      ['Disaster recovery', 'Warm standby, replication, orchestration, recovery runbooks, and tested failover.'],
      ['Cyber recovery', 'Immutable copies, isolated recovery, malware validation, and incident restoration.'],
    ],
    outcomes: [
      'Measurable RPO and RTO',
      'Lower ransomware exposure',
      'Verified recovery readiness',
      'More defensible compliance',
    ],
  },
  'AI, Data & Automation': {
    usage: [
      'Connect distributed business data for reporting, analytics, and governed AI applications.',
      'Remove repetitive work through document processing, workflow automation, and intelligent agents.',
      'Build predictive and generative AI solutions that support real business decisions.',
    ],
    capabilities: [
      ['Data foundation', 'Data integration, quality, governance, lakehouse, and analytics architecture.'],
      ['Applied AI', 'RAG, copilots, document intelligence, forecasting, and recommendation systems.'],
      ['Workflow automation', 'API integration, orchestration, approvals, monitoring, and exception handling.'],
      ['Responsible AI', 'Prompt controls, human review, access controls, evaluation, and auditability.'],
    ],
    outcomes: [
      'Less manual effort',
      'Faster information access',
      'More consistent decisions',
      'New customer and employee experiences',
    ],
  },
  'Cybersecurity & IAM': {
    usage: [
      'Protect employees, privileged users, applications, endpoints, networks, and cloud workloads.',
      'Replace fragmented access processes with centralized identity and least-privilege controls.',
      'Improve security operations and demonstrate compliance across an expanding digital estate.',
    ],
    capabilities: [
      ['Identity & access', 'SSO, MFA, passwordless access, conditional access, lifecycle, and privileged identity.'],
      ['Security architecture', 'Zero-trust network and cloud segmentation, endpoint security, and data protection.'],
      ['Threat detection', 'SIEM, SOC monitoring, vulnerability management, incident response, and threat hunting.'],
      ['Compliance governance', 'Policy, risk assessments, audit evidence, remediation, and security baselines.'],
    ],
    outcomes: [
      'Reduced identity risk',
      'Stronger least-privilege access',
      'Improved threat visibility',
      'Simplified compliance evidence',
    ],
  },
  'Managed Services & FinOps': {
    usage: [
      'Give internal teams 24/7 operational coverage across cloud and IT environments.',
      'Control cloud spending with ownership, budgets, anomaly detection, and optimization programs.',
      'Standardize patching, monitoring, incident response, reporting, and continual improvement.',
    ],
    capabilities: [
      ['Managed operations', 'NOC/SOC coverage, monitoring, incident management, patching, and problem resolution.'],
      ['Cost visibility', 'Allocation, tagging, showback, budgets, forecasts, and spend anomaly detection.'],
      ['Optimization', 'Right-sizing, reservations, savings plans, architecture tuning, and waste reduction.'],
      ['Continuous governance', 'Policy enforcement, reporting, SLAs, FinOps reviews, and improvement roadmaps.'],
    ],
    outcomes: [
      'More predictable operating cost',
      'Reduced engineering workload',
      'Faster incident response',
      'Accountable cloud ownership',
    ],
  },
};

export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const [rows] = await pool.query(
      'SELECT title, short_desc FROM services WHERE slug = ? LIMIT 1',
      [slug]
    );

    if (!rows.length) {
      return { title: 'Service Not Found | GlobusPhere' };
    }

    return {
      title: `${rows[0].title} | GlobusPhere Technologies`,
      description: rows[0].short_desc,
    };
  } catch (error) {
    console.error('Service metadata DB error:', error);
    return { title: 'Services | GlobusPhere Technologies' };
  }
}

export default async function ServiceDetailPage({ params }) {
  await connection();
  const { slug } = await params;
  let rows = [];

  try {
    [rows] = await pool.query(
      'SELECT * FROM services WHERE slug = ? LIMIT 1',
      [slug]
    );
  } catch (error) {
    console.error('Service detail DB error:', error);
  }

  if (!rows.length) {
    const detailTitle = Object.keys(serviceDetails).find((title) =>
      title.toLowerCase().replace(/[^a-z0-9]/g, '') ===
      String(slug).toLowerCase().replace(/[^a-z0-9]/g, '')
    );

    if (detailTitle) {
      rows = [{
        title: detailTitle,
        short_desc: {
          'Cloud Service': 'Modern cloud platforms designed for security, scalability, and reliable performance.',
          'IT Infrastructure': 'High-performance infrastructure that keeps applications and teams connected.',
          'Backup & Disaster Recovery': 'Resilient backup and recovery strategies that keep your business running.',
          'AI, Data & Automation': 'Practical AI and automation that turn business data into everyday value.',
          'Cybersecurity & IAM': 'Zero-trust protection for identities, applications, systems, and sensitive data.',
          'Managed Services & FinOps': 'Proactive operations and cost governance for a healthier technology estate.',
        }[detailTitle],
      }];
    } else {
      notFound();
    }
  }

  const service = rows[0];
  const description =
    service.description ||
    service.short_desc ||
    'Build a secure, scalable, and measurable technology environment with our specialists.';
  const detail =
    serviceDetails[service.title] ||
    serviceDetails[
      Object.keys(serviceDetails).find((title) =>
        title.toLowerCase().replace(/[^a-z0-9]/g, '') ===
        String(slug).toLowerCase().replace(/[^a-z0-9]/g, '')
      )
    ] ||
    null;
  const displayedCapabilities = detail?.capabilities || capabilities;

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[110px]"
          />
          <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" />
              All services
            </Link>

            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Enterprise service
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
                {service.short_desc}
              </p>
              <Link
                href="#consultation"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Discuss your project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_0.72fr] lg:py-24">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Service overview
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Technology that delivers measurable outcomes
            </h2>
            <p className="mt-6 leading-8 text-slate-400">{description}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {displayedCapabilities.map((capability) => {
                const [title, text] = Array.isArray(capability)
                  ? capability
                  : [capability.title, capability.description];
                return (
                <article
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-4 font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                </article>
                );
              })}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-cyan-500/20 bg-[#0B1020] p-6 md:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">
              Built for enterprise reliability
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              {[
                'Security-first architecture',
                'Clear scope and delivery milestones',
                'Knowledge transfer and documentation',
                'Post-implementation optimization',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        {detail && (
          <section className="border-y border-white/10 bg-white/[0.025]">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  When customers use this
                </span>
                <h2 className="mt-3 text-3xl font-bold text-white">
                  Common customer scenarios
                </h2>
                <ul className="mt-6 space-y-4">
                  {detail.usage.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  The expected impact
                </span>
                <h2 className="mt-3 text-3xl font-bold text-white">
                  Business outcomes
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {detail.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="flex min-h-24 items-center rounded-xl border border-cyan-500/15 bg-[#0B1020] px-5 text-sm font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="mr-3 h-5 w-5 shrink-0 text-cyan-400" />
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                Our approach
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                From assessment to continuous improvement
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map(([number, title, text]) => (
                <article key={number} className="rounded-2xl border border-white/10 bg-[#0B1020] p-6">
                  <span className="text-xs font-bold tracking-wider text-cyan-400">{number}</span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="consultation" className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                Start a conversation
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Get a tailored solution for your team
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Share your goals and challenges. Our specialists will help you
                identify the right architecture, roadmap, and next steps.
              </p>
              <div className="mt-8 space-y-3 text-sm text-slate-300">
                <p><strong className="text-white">Email:</strong> info@globusphere.com</p>
                <p><strong className="text-white">Phone:</strong> +91 97419 71418</p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
