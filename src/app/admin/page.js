import React from 'react';
import pool from '@/lib/db';

import { ShieldAlert, Mail, Phone, Clock, CheckCircle2 } from 'lucide-react';

// export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage({ searchParams }) {
 const resolvedParams = await searchParams;
 const providedKey = resolvedParams?.key;
 const validKey = process.env.ADMIN_SECRET_KEY;
 if (!validKey || providedKey !== validKey) {
 return (
 <div className="min-h-screen bg-[#060913] text-slate-100 flex itemscenter justify-center px-6">
 <div className="max-w-md w-full rounded-2xl border border-rose-500/30 
bg-[#0B1020] p-8 text-center">
 <ShieldAlert className="w-12 h-12 text-rose-400 mx-auto mb-4" />
 <h1 className="text-xl font-bold text-white">Unauthorized Access</h1>
 <p className="text-sm text-slate-400 mt-2">
 Append <code className="text-cyan-
400">?key=YOUR_ADMIN_SECRET_KEY</code> to the URL to view leads.
 </p>
 </div>
 </div>
 );
 }
 const [leads] = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 100');
 return (
 <div className="min-h-screen bg-[#060913] text-slate-100 p-6 md:p-12">
 <div className="max-w-7xl mx-auto">
 <div className="flex flex-wrap items-center justify-between gap-4 pb-8 
border-b border-white/10">
 <div>
 <h1 className="text-2xl md:text-3xl font-bold text-white">
 Globus<span className="text-cyan-400">Phere</span> — Consultation 
Leads
 </h1>
 <p className="text-sm text-slate-400 mt-1">Showing latest 
{leads.length} inquiries from MySQL</p>
 </div>
 <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border 
border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center 
gap-2">
 <CheckCircle2 className="w-4 h-4" /> Database Connected
 </span>
 </div>
 <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 
bg-[#0B1020]">
 <table className="w-full text-left text-sm">
 <thead className="border-b border-white/10 bg-white/.2 text-xs 
uppercase text-slate-400">
 <tr>
 <th className="py-4 px-5">Client</th>
 <th className="py-4 px-5">Service Interest</th>
 <th className="py-4 px-5">Message</th>
 <th className="py-4 px-5">Submitted</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-white/5">
 {leads.length === 0 ? (
 <tr>
 <td colSpan={4} className="py-12 text-center text-slate-
500">No consultation inquiries yet.</td>
 </tr>
 ) : (
 leads.map((lead) => (
 <tr key={lead.id} className="hover:bg-white/.2 
transition">
 <td className="py-4 px-5 align-top">
 <div className="font-semibold textwhite">{lead.full_name}</div>
 <div className="flex items-center gap-1.5 text-xs textcyan-400 mt-1">
 <Mail className="w-3.5 h-3.5" />
 <a 
href={`mailto:${lead.work_email}`}>{lead.work_email}</a>
 </div>
 {lead.phone && (
 <div className="flex items-center gap-1.5 text-xs textslate-400 mt-1">
 <Phone className="w-3.5 h-3.5" />
 <span>{lead.phone}</span>
 </div>
 )}
 </td>
 <td className="py-4 px-5 align-top">
 <span className="inline-block px-3 py-1 rounded-full 
text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
 {lead.service_interest || 'General'}
 </span>
 </td>
 <td className="py-4 px-5 align-top max-w-md text-slate-300 
text-xs leading-relaxed">
 {lead.message || '—'}
 </td>
 <td className="py-4 px-5 align-top text-xs text-slate-400 
whitespace-nowrap">
 <div className="flex items-center gap-1.5">
 <Clock className="w-3.5 h-3.5" />
 <span>{new 
Date(lead.created_at).toLocaleString()}</span>
 </div>
 </td>
 </tr>
 ))
 )}
 </tbody>
 </table>
 </div>
 </div>
 </div>
 );
}
