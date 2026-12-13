
import React from 'react';
import Link from 'next/link';
import pool from '@/lib/db';
import ContactForm from '@/components/ContactForm';
import Navbar from '@/components/Navbar';

export const instant = false;

import {
  Cloud,
  Server,
  ShieldCheck,
  Cpu,
  Lock,
  TrendingDown,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Terminal
} from 'lucide-react';

const ICON_MAP = {
  Cloud,
  Server,
  ShieldCheck,
  Cpu,
  Lock,
  TrendingDown
};

export default async function HomePage() {
  let services = [];

  try {
    const [rows] = await pool.query(
      'SELECT * FROM services ORDER BY display_order ASC'
    );

    services = rows;
  } catch (err) {
    console.error('DB Fetch Error:', err);
  }

  return (
    <div className="relative isolate min-h-screen bg-[#060913] text-slate-100 selection:bg-cyan-500/30">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
      >
        <source src="/assets/videos/1.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#060913]/75"
      />

      <div className="relative z-10">
        <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-24 px-6">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-cyan-500/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Cloud, FinOps &amp; AI Engineering</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Transforming Business with Cloud, FinOps &amp; Applied AI
          </h1>

          <p className="mt-6 text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            GlobusPhere helps enterprises modernize multi-cloud infrastructure,
            enforce shift-left cloud cost guardrails, automate workflows with AI,
            and lock down zero-trust security.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            <a
              href="#contact"
              className="px-7 py-3.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold flex items-center gap-2 hover:opacity-95 transition shadow-lg shadow-cyan-500/20"
            >
              Schedule a Strategy Call
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#finops"
              className="px-7 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-medium transition"
            >
              Explore FinOps Guardrails
            </a>

          </div>

          {/* Statistics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-white/10 py-8">

            <div>
              <div className="text-3xl font-bold text-white">6+ Years</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                Cloud &amp; AI Delivery
              </div>
            </div>

            <div>
              <div className="text-3xl font-bold text-cyan-400">35% Avg</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                Cloud Spend Saved
              </div>
            </div>

            <div>
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                Managed NOC &amp; SOC
              </div>
            </div>

            <div>
              <div className="text-3xl font-bold text-cyan-400">99.9%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                Uptime SLA Focus
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FinOps Interactive Preview */}
      <section
        id="finops"
        className="py-20 px-6 border-t border-white/5 bg-slate-950/60"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              Single Pane of Glass
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Cloud Financial Intelligence &amp; Shift-Left Cost Guardrails
            </h2>

            <p className="text-slate-400 mt-4 leading-relaxed">
              Track every dollar across AWS, Azure, and Google Cloud.
              Price every infrastructure change right inside your CI/CD
              pull request before it ships, automatically returning an
              Allow, Warn, or Block policy decision.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-300">

              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                Real-time cost anomaly detection across AWS, Azure &amp; GCP
              </li>

              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                Automated CI/CD budget enforcement on every Git commit
              </li>

              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                AI workload GPU &amp; token cost optimization
              </li>

            </ul>
          </div>

          {/* FinOps Terminal Preview */}
          <div className="rounded-2xl border border-white/10 bg-[#0B1020] p-6 shadow-2xl font-mono text-xs">

            <div className="flex items-center gap-2 pb-4 border-b border-white/10 text-slate-400">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>globusphere-finops-guardrail — PR #418</span>
            </div>

            <div className="mt-4 space-y-2.5 text-slate-300">

              <p className="text-slate-500">
                $ globusphere cost-check --env production
              </p>

              <p>
                • Resource:
                <span className="text-white">
                  aws_eks_node_group.ai_inference
                </span>
              </p>

              <p>
                • Monthly Delta:
                <span className="text-amber-400">
                  +$1,420.00 / mo (+18%)
                </span>
              </p>

              <p>
                • Budget Threshold:
                <span className="text-slate-400">
                  $1,000.00 / mo max
                </span>
              </p>

              <div className="mt-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300">
                STATUS: BLOCKED — Exceeds team FinOps policy.
                Switch to Spot/Graviton to save $890/mo.
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Six Pillars of Excellence */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">

          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
            What We Do
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Six Pillars of Excellence
          </h2>

          <p className="text-slate-400 mt-3">
            Click any pillar to explore deliverables and architecture solutions.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service) => {
            const IconComponent = ICON_MAP[service.icon_name] || Cloud;

            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group block p-7 rounded-2xl border border-white/10 bg-white/0.02 hover:bg-white/5 hover:border-cyan-500/40 transition duration-300"
              >

                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-105 transition">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold text-white flex items-center justify-between">
                  <span>{service.title}</span>

                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition" />
                </h3>

                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  {service.short_desc}
                </p>

              </Link>
            );
          })}

        </div>
      </section>

      {/* Technology Partners */}
      <section
        id="partners"
        className="py-20 px-6 border-t border-white/5 bg-slate-950/40"
      >
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-2xl md:text-3xl font-bold">
            Ecosystem &amp; Technology Partners
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Certified solutions across cloud, security, virtualization, and backup
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-sm font-semibold text-slate-300">

            {[
              'AWS',
              'Microsoft Azure',
              'Google Cloud',
              'Palo Alto Networks',
              'Fortinet',
              'Okta & Entra ID',
              'VMware',
              'Nutanix',
              'Dell Technologies',
              'Veeam',
              'Rubrik',
              'Commvault & Acronis'
            ].map((partner) => (

              <div
                key={partner}
                className="py-4 px-3 rounded-xl border border-white/10 bg-white/0.02 flex items-center justify-center text-center"
              >
                {partner}
              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 px-6 border-t border-white/10"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-5 space-y-4">

            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              Start Today
            </span>

            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Modernize &amp; Optimize Your Cloud?
            </h2>

            <p className="text-slate-400 leading-relaxed">
              Connect with our certified cloud architects and FinOps
              specialists in Gurugram to build a tailored roadmap.
            </p>

            <div className="pt-4 space-y-2 text-sm text-slate-300">
              <p>
                <strong>Email:</strong> info@globusphere.com
              </p>

              <p>
                <strong>Support:</strong> support@globusphere.com
              </p>

              <p>
                <strong>Phone:</strong> +91 97419 71418 | +91 73031 63889
              </p>
            </div>

          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#04060D]/80 py-12 px-6 text-xs text-slate-400">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

          <div>
            <span className="text-base font-bold text-white">
              Globus<span className="text-cyan-400">Phere</span>
            </span>

            <span className="ml-3">
              Modernize • Optimize • Secure • Grow
            </span>
          </div>

          <p className="text-center md:text-right">
            Coca Cola Building, First Floor Livance - Enkay Tower,
            Plot No. B &amp; B1, Udyog Vihar Phase V, Gurugram 122016
          </p>

        </div>

        <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-white/5 text-center text-slate-500">
          Copyright © 2026 GlobusPhere Technologies. All Rights Reserved.
        </div>

      </footer>

      </div>
    </div>
  );
}
