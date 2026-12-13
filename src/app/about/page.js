import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

import {
 ArrowLeft, Target, ShieldCheck, Cpu, TrendingDown, Users, Sparkles
} from 'lucide-react';



export const metadata = {
 title: 'About Us | GlobusPhere Technologies',
 description: 'Learn how GlobusPhere empowers enterprises with Cloud, FinOps, Cybersecurity, and Applied AI solutions.',
};
export default function AboutPage() {
 const pillars = [
 {
 title: 'AI-First Engineering',
 desc: 'We embed practical Generative AI and workflow automation into enterprise operations to eliminate manual bottlenecks.',
 icon: Cpu,
 },
 {
 title: 'Zero-Trust Security & Compliance',
 desc: 'Every cloud and infrastructure architecture is built with strict IAM governance, encryption, and compliance standards.',
 icon: ShieldCheck,
 },
 {
 title: 'FinOps & Cost Accountability',
 desc: 'We bring shift-left financial guardrails so engineering teams ship faster without unexpected cloud billing spikes.',
 icon: TrendingDown,
 },
 {
 title: 'Long-Term Strategic Partnership',
 desc: 'From initial architecture assessment to 24/7 managed NOC/SOC support, we stay accountable for measurable outcomes.',
 icon: Users,
 },
 ];
 return (
 <div className="min-h-screen bg-[#060913] text-slate-100">
 {/* Top Bar */}
 <div className="border-b border-white/10 bg-[#060913]/90 backdrop-blur-md 
sticky top-0 z-50">
 <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justifybetween">
 <Link href="/" className="inline-flex items-center gap-2 text-sm 
text-slate-300 hover:text-cyan-400 transition">
 <ArrowLeft className="w-4 h-4" /> Back to Home
 </Link>
 <span className="font-bold text-lg">
 Globus<span className="text-cyan-400">Phere</span>
 </span>
 </div>
 </div>
 <Navbar />
 {/* Hero */}
 <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
 <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-
6">
 <Sparkles className="w-3.5 h-3.5" />
 <span>Who We Are</span>
 </div>
 <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight textwhite">
 Modernizing Enterprise IT for the Cloud &amp; AI Era
 </h1>
 <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-3xl mxauto">
 Headquartered in Gurugram, GlobusPhere Technologies is a specialized 
Cloud, FinOps, Cybersecurity, and AI consulting
 partner. With over 6 years of hands-on delivery experience, we help 
organizations transform legacy infrastructure
 into resilient, cost-efficient digital platforms.
 </p>
 </section>
 {/* Mission & Vision Cards */}
 <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-
8">
 <div className="p-8 rounded-2xl border border-white/10 bg-[#0B1020]">
 <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border bordercyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
 <Target className="w-5 h-5" />
 </div>
 <h2 className="text-2xl font-bold text-white">Our Mission</h2>
 <p className="text-slate-400 mt-3 leading-relaxed text-sm">
 To empower businesses globally with transparent cloud economics, 
rock-solid cybersecurity, and intelligent
 automation—turning technology investments into predictable business 
growth.
 </p>
 </div>
 <div className="p-8 rounded-2xl border border-white/10 bg-[#0B1020]">
 <div className="w-11 h-11 rounded-xl bg-blue-500/10 border borderblue-500/20 flex items-center justify-center text-blue-400 mb-4">
 <Sparkles className="w-5 h-5" />
 </div>
 <h2 className="text-2xl font-bold text-white">Why Enterprises Choose 
Us</h2>
 <p className="text-slate-400 mt-3 leading-relaxed text-sm">
 Unlike traditional IT vendors, we combine deep multi-cloud 
engineering (AWS, Azure, GCP) with real-time FinOps
 cost governance—ensuring every workload is secure, scalable, and 
financially optimized from day one.
 </p>
 </div>
 </section>
 {/* Core Values Grid */}
 <section className="max-w-6xl mx-auto px-6 py-16">
 <h2 className="text-3xl font-bold text-center mb-12">Our Core Operating 
Principles</h2>
 <div className="grid sm:grid-cols-2 gap-6">
 {pillars.map((item) => {
 const Icon = item.icon;
 return (
 <div key={item.title} className="p-6 rounded-2xl border borderwhite/10 bg-white/.2">
 <Icon className="w-6 h-6 text-cyan-400 mb-3" />
 <h3 className="text-lg font-semibold textwhite">{item.title}</h3>
 <p className="text-slate-400 text-sm mt-2 leadingrelaxed">{item.desc}</p>
 </div>
 );
 })}
 </div>
 </section>
 </div>
 );
}
