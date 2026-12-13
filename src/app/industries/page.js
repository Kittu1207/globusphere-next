import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

import {
 ArrowLeft, Landmark, HeartPulse, ShoppingBag, CloudCog,
 Factory, GraduationCap, Truck, Shield, ArrowRight
} from 'lucide-react';
export const metadata = {
 title: 'Industries We Serve | GlobusPhere Technologies',
 description: 'Tailored Cloud, FinOps, Cybersecurity, and AI solutions across BFSI, Healthcare, Retail, Manufacturing, and SaaS.',
};
const INDUSTRIES = [
 { name: 'BFSI & FinTech', desc: 'Zero-trust identity governance, PCI-DSS compliant cloud architectures, and AI-driven fraud detection.', icon: Landmark 
},
 { name: 'Healthcare & Life Sciences', desc: 'HIPAA-ready data lakes, clinical workflow automation, and encrypted backup & disaster recovery.', icon: 
HeartPulse },
 { name: 'Retail & eCommerce', desc: 'Auto-scaling cloud infrastructure for peak traffic sales, recommendation engines, and customer analytics.', icon: 
ShoppingBag },
 { name: 'Technology & SaaS', desc: 'Shift-left FinOps cost guardrails, Kubernetes optimization, and multi-tenant cloud security.', icon: CloudCog },
 { name: 'Manufacturing & Robotics', desc: 'Industrial IoT data pipelines, predictive maintenance models, and resilient hybrid infrastructure.', icon: 
Factory },
 { name: 'Education & EdTech', desc: 'High-availability learning platforms, cloud cost optimization, and automated student support AI.', icon: 
GraduationCap },
 { name: 'Logistics & Supply Chain', desc: 'Real-time fleet telemetry analytics, ERP cloud migration, and automated demand forecasting.', icon: Truck 
},
 { name: 'IT / ITeS & Enterprise Services', desc: '24/7 managed cloud operations, identity lifecycle automation (Okta/Entra), and SOC monitoring.', 
icon: Shield },
];
export default function IndustriesPage() {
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
 <section className="max-w-5xl mx-auto px-6 pt-20 pb-14 text-center">
 <span className="text-cyan-400 text-xs font-semibold uppercase 
tracking-wider">Domain Expertise</span>
 <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight textwhite mt-2">
 Trusted IT Solutions for Every Industry
 </h1>
 <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
 We tailor cloud architecture, FinOps guardrails, and applied AI to 
meet the compliance and performance demands of your sector.
 </p>
 </section>
 {/* Industries Grid */}
 <section className="max-w-7xl mx-auto px-6 pb-24">
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
 {INDUSTRIES.map((item) => {
 const Icon = item.icon;
 return (
 <div
 key={item.name}
 className="p-6 rounded-2xl border border-white/10 bg-[#0B1020] 
hover:border-cyan-500/40 transition flex flex-col justify-between"
 >
 <div>
 <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border 
border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
 <Icon className="w-5 h-5" />
 </div>
 <h2 className="text-lg font-bold text-white">{item.name}</h2>
 <p className="text-slate-400 text-sm mt-2 leadingrelaxed">{item.desc}</p>
 </div>
 <Link
 href="/#contact"
 className="mt-6 inline-flex items-center gap-1.5 text-xs 
font-semibold text-cyan-400 hover:text-cyan-300"
 >
 Discuss Your Use Case <ArrowRight className="w-3.5 h-3.5" />
 </Link>
 </div>
 );
 })}
 </div>
 </section>
 </div>
 );
}
