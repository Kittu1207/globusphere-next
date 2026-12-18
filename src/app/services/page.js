import Link from 'next/link';
import pool from '@/lib/db';
import Navbar from '@/components/Navbar';
import { connection } from 'next/server';
import {
  ArrowRight,
  Cloud,
  Cpu,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';

export const metadata = {
  title: 'Services | GlobusPhere Technologies',
  description:
    'Cloud, infrastructure, backup, AI, cybersecurity, managed services, and FinOps solutions.',
};

const icons = [Cloud, Server, ShieldCheck, Cpu, Lock, TrendingDown];
export const instant = false;

const prototypeServices = [
  {
    title: 'Cloud Service',
    slug: 'cloud-service',
    short_desc: 'Modern cloud platforms designed for security, scalability, and reliable performance.',
  },
  {
    title: 'IT Infrastructure',
    slug: 'it-infrastructure',
    short_desc: 'High-performance infrastructure that keeps applications and teams connected.',
  },
  {
    title: 'Backup & Disaster Recovery',
    slug: 'backup-disaster-recovery',
    short_desc: 'Resilient backup and recovery strategies that keep your business running.',
  },
  {
    title: 'AI, Data & Automation',
    slug: 'ai-data-automation',
    short_desc: 'Practical AI and automation that turn business data into everyday value.',
  },
  {
    title: 'Cybersecurity & IAM',
    slug: 'cybersecurity-iam',
    short_desc: 'Zero-trust protection for identities, applications, systems, and sensitive data.',
  },
  {
    title: 'Managed Services & FinOps',
    slug: 'managed-services-finops',
    short_desc: 'Proactive operations and cost governance for a healthier technology estate.',
  },
];

const partners = [
  'Amazon Web Services',
  'Microsoft Azure',
  'Google Cloud',
  'Palo Alto Networks',
  'Fortinet',
  'Okta',
  'VMware',
  'Veeam',
];

export default async function ServicesPage() {
  await connection();
  let services = prototypeServices;

  try {
    const [rows] = await pool.query(
      'SELECT id, title, slug, short_desc, display_order FROM services ORDER BY display_order ASC'
    );
    if (rows.length > 0) {
      services = rows;
    }
  } catch (error) {
    console.error('Services listing DB error:', error);
  }

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[110px]"
          />
          <div className="relative mx-auto max-w-5xl px-6 py-20 text-center md:py-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Enterprise technology services
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              Solutions built around your business goals
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
              Modernize infrastructure, improve financial governance, automate
              operations, and secure every layer of your technology estate.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="mb-10 text-center md:mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Six pillars of excellence
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              One team. One connected technology strategy.
            </h2>
          </div>

          {services.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <Link
                    key={service.id || service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex min-h-72 flex-col rounded-2xl border border-white/10 border-b-4 border-b-[#68bd48] bg-[#0B1020] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-[0_18px_50px_rgba(34,211,238,0.10)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500/15">
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </div>
                    <h2 className="mt-6 text-xl font-bold text-white">{service.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
                      {service.short_desc}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">
                      Explore service
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#0B1020] px-6 py-16 text-center">
              <h2 className="text-2xl font-bold text-white">Services are being updated</h2>
              <p className="mt-3 text-slate-400">
                Please contact our team for a tailored solution.
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>

        <section className="border-y border-white/10 bg-white/[0.025]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                Powered by the right partners
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                We make cloud adoption easy and reliable
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Our architects bring proven platforms together, handle the technical complexity,
                and create a secure, dependable environment that your team can confidently operate.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="flex min-h-24 items-center justify-center rounded-xl border border-white/10 bg-[#0B1020] px-4 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-500/30"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.06] p-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Not sure which service fits?
              </h2>
              <p className="mt-2 text-slate-400">
                Start with a no-obligation architecture and readiness assessment.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Schedule a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
