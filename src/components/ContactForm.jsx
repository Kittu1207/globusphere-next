'use client';
import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
export default function ContactForm() {
 const [formData, setFormData] = useState({
 name: '',
 email: '',
 phone: '',
 service: 'Cloud Services',
 message: '',
 });
 const [status, setStatus] = useState({ type: 'idle', msg: '' });
 const handleChange = (e) => {
 setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
 };
 const handleSubmit = async (e) => {
 e.preventDefault();
 setStatus({ type: 'loading', msg: '' });
 try {
 const res = await fetch('/api/contact', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify(formData),
 });
 const data = await res.json();
 if (!res.ok) throw new Error(data.error || 'Something went wrong');
 setStatus({
 type: 'success',
 msg: data.notificationSent
 ? 'Thank you! Our Cloud & AI consulting team will reach out within 24 hours.'
 : 'Your inquiry was received, but the email notification could not be sent. Please contact info@globusphere.com.',
 });
 setFormData({ name: '', email: '', phone: '', service: 'Cloud Services', 
message: '' });
 } catch (err) {
 setStatus({ type: 'error', msg: err.message });
 }
 };
 return (
 <div className="rounded-2xl border border-white/10 bg-[#0B1020] p-8 shadow-
2xl">
 <h3 className="text-2xl font-bold text-white">Schedule a Free 
Consultation</h3>
 <p className="text-sm text-slate-400 mt-1">Tell us about your cloud, 
FinOps, security, or AI goals.</p>
 <form onSubmit={handleSubmit} className="mt-6 space-y-4">
 <div className="grid sm:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-medium text-slate-300 mb-
1.5">Full Name *</label>
 <input
 type="text"
 name="name"
 required
 value={formData.name}
 onChange={handleChange}
 placeholder="Rahul Sharma"
  className="w-full rounded-xl border border-white/10 bg-slate-
950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-
500 focus:outline-none"
 />
 </div>
 <div>
 <label className="block text-xs font-medium text-slate-300 mb-
1.5">Work Email *</label>
 <input
 type="email"
 name="email"
 required
 value={formData.email}
 onChange={handleChange}
 placeholder="rahul@company.com"
 className="w-full rounded-xl border border-white/10 bg-slate-
950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-
500 focus:outline-none"
 />
 </div>
 </div>
 <div className="grid sm:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-medium text-slate-300 mb-
1.5">Phone Number</label>
 <input
 type="tel"
 name="phone"
 value={formData.phone}
 onChange={handleChange}
 placeholder="+91 98765 43210"
 className="w-full rounded-xl border border-white/10 bg-slate-
950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-
500 focus:outline-none"
 />
 </div>
 <div>
 <label className="block text-xs font-medium text-slate-300 mb-
1.5">Area of Interest</label>
 <select
 name="service"
 value={formData.service}
 onChange={handleChange}
 className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white scheme-dark focus:border-cyan-500 focus:outline-none"
 >
 <option className="bg-slate-950 text-white" value="Cloud Services">
 Cloud Services (AWS / Azure / GCP)
 </option>
 <option className="bg-slate-950 text-white" value="Managed Services & FinOps">
 Managed Services &amp; FinOps
 </option>
 <option className="bg-slate-950 text-white" value="AI, Data & Automation">
 Generative AI, Data &amp; Automation
 </option>
 <option className="bg-slate-950 text-white" value="Cybersecurity & IAM">
 Cybersecurity &amp; IAM Solutions
 </option>
 <option className="bg-slate-950 text-white" value="Backup & Disaster Recovery">
 Backup &amp; Disaster Recovery
 </option>
 <option className="bg-slate-950 text-white" value="IT Infrastructure">
 IT Infrastructure &amp; Virtualization
 </option>
 </select>
 </div>
 </div>
 <div>
    <label className="block text-xs font-medium text-slate-300 mb-
1.5">Project Details</label>
 <textarea
 name="message"
 rows={4}
 value={formData.message}
 onChange={handleChange}
 placeholder="Briefly describe your current environment or 
challenge..."
 className="w-full rounded-xl border border-white/10 bg-slate-950/80 
px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 
focus:outline-none"
 />
 </div>
 {status.type === 'success' && (
 <div className="flex items-center gap-2 rounded-xl border borderemerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
 <CheckCircle2 className="w-4 h-4 shrink-0" />
 <span>{status.msg}</span>
 </div>
 )}
 {status.type === 'error' && (
 <div className="flex items-center gap-2 rounded-xl border borderrose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
 <AlertCircle className="w-4 h-4 shrink-0" />
 <span>{status.msg}</span>
 </div>
 )}
 <button
 type="submit"
 disabled={status.type === 'loading'}
 className="w-full py-3 rounded-xl bg-linear-to-r from-cyan-500 toblue-600 hover:opacity-95 text-white font-semibold text-sm flex items-center 
justify-center gap-2 transition disabled:opacity-50"
 >
 {status.type === 'loading' ? (
 <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
 ) : (
 <>Request Consultation <Send className="w-4 h-4" /></>
 )}
 </button>
 </form>
 </div>
 );
}