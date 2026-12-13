import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import pool from '@/lib/db';
import ContactForm from '@/components/ContactForm';
import { ArrowLeft, CheckCircle2, Shield, Sparkles } from 'lucide-react';
export async function generateMetadata({ params }) {
 const { slug } = await params;
 const [rows] = await pool.query('SELECT title, short_desc FROM services WHERE 
slug = ?', [slug]);
 if (!rows.length) return { title: 'Service Not Found | GlobusPhere' };
 return {
 title: `${rows[0].title} | GlobusPhere Technologies`,
 description: rows[0].short_desc,
 };
}
export default async function ServiceDetailPage({ params }) {
 const { slug } = await params;
 const [rows] = await pool.query('SELECT * FROM services WHERE slug = ?', 
[slug]);
 if (!rows.length) notFound();
 const service = rows[0];
 return (
 <div className="min-h-screen bg-[#060913] text-slate-100">
 <div className="border-b border-white/10 bg-[#060913]/90 backdrop-blurmd">
 <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justifybetween">
 <Link href="/" className="inline-flex items-center gap-2 text-sm 
text-slate-300 hover:text-cyan-400 transition">
 <ArrowLeft className="w-4 h-4" /> Back to Home
 </Link>
 <span className="font-bold text-lg">Globus<span className="text-cyan-
400">Phere</span></span>
 </div>
 </div>
 <main className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-12 
items-start">
 <div className="lg:col-span-7 space-y-6">
 <div className="inline-flex items-center gap-2 px-3.5 py-1 roundedfull border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs fontmedium">
 <Sparkles className="w-3.5 h-3.5" />
 <span>Enterprise Solution</span>
 </div>
 <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight 
text-white">{service.title}</h1>
 <p className="text-lg text-slate-300 leadingrelaxed">{service.short_desc}</p>
 <div className="pt-4 border-t border-white/10 space-y-4">
 <h2 className="text-xl font-semibold text-white">Key Capabilities 
&amp; Deliverables</h2>
 <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
 <div className="p-4 rounded-xl border border-white/10 bgwhite/[0.02] flex items-start gap-3">
 <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" 
/>
 <div>
     <div className="font-semibold text-white">Architecture &amp; 
Assessment</div>
 <p className="text-slate-400 text-xs mt-1">Full audit of 
workloads, security posture, and cloud spend.</p>
 </div>
 </div>
 <div className="p-4 rounded-xl border border-white/10 bgwhite/[0.02] flex items-start gap-3">
 <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" 
/>
 <div>
 <div className="font-semibold text-white">Zero-Downtime 
Migration</div>
 <p className="text-slate-400 text-xs mt-1">Automated CI/CD 
deployment pipelines with rollback guardrails.</p>
 </div>
 </div>
 <div className="p-4 rounded-xl border border-white/10 bgwhite/[0.02] flex items-start gap-3">
 <Shield className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
 <div>
 <div className="font-semibold text-white">Compliance &amp; 
Governance</div>
 <p className="text-slate-400 text-xs mt-1">Built-in ISO, 
SOC2, and Zero-Trust IAM access policies.</p>
 </div>
 </div>
 <div className="p-4 rounded-xl border border-white/10 bgwhite/[0.02] flex items-start gap-3">
 <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" 
/>
 <div>
 <div className="font-semibold text-white">24/7 Managed 
Support</div>
 <p className="text-slate-400 text-xs mt-1">Continuous 
monitoring, SLA response, and monthly FinOps reviews.</p>
 </div>
 </div>
 </div>
 </div>
 </div>
 <div className="lg:col-span-5">
 <ContactForm />
 </div>
 </main>
 </div>
 );
}
