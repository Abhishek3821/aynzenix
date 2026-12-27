'use client';

import { useState } from 'react';

const field = 'mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400';
const countries = ['Australia', 'Canada', 'France', 'Germany', 'India', 'Singapore', 'South Africa', 'United Arab Emirates', 'United Kingdom', 'United States'];
const services = ['Forex Broker', 'Crypto Exchange', 'Crypto Broker', 'Liquidity Provider', 'AynX Trader', 'AynX Core', 'AynX Copy', 'AynX Connect', 'PAMM', 'MAM', 'MT5 Service', 'cTrader Service', 'Other'];

export default function EnquiryForm() {
  const [requirements, setRequirements] = useState('');
  const [status, setStatus] = useState('');

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Existing client: ${data.get('existingClient')}`,
      `Name: ${data.get('firstName')} ${data.get('lastName')}`,
      `Country: ${data.get('country')}`,
      `Phone: ${data.get('phoneNumber')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      `Additional requirements: ${data.get('additionalRequirements') || 'None'}`,
      `Marketing consent: ${data.get('marketingConsent') ? 'Yes' : 'No'}`,
      'Privacy policy acknowledged: Yes',
    ].join('\n');
    window.location.href = `mailto:sales@aynzenix.com?subject=${encodeURIComponent(`Website enquiry: ${data.get('service')}`)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app will open with your enquiry. Please send the email to complete your request.');
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-4xl space-y-6 rounded-[28px] border border-white/10 bg-white/[.02] p-[clamp(20px,4vw,40px)] shadow-[0_24px_90px_#0005]">
      <fieldset className="rounded-2xl border border-white/10 bg-black/20 p-4">
        <legend className="px-2 text-sm font-medium text-slate-300">Are you an existing client?</legend>
        <div className="flex gap-3">
          {['Yes', 'No'].map(answer => <label key={answer} className="flex cursor-pointer items-center gap-2 rounded-xl bg-white/5 px-5 py-2 text-sm"><input type="radio" name="existingClient" value={answer} required className="accent-cyan-400" />{answer}</label>)}
        </div>
      </fieldset>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-300">First Name<input name="firstName" autoComplete="given-name" placeholder="John" required maxLength={80} className={field} /></label>
        <label className="text-sm font-medium text-slate-300">Last Name<input name="lastName" autoComplete="family-name" placeholder="Doe" required maxLength={80} className={field} /></label>
        <label className="text-sm font-medium text-slate-300">Country<input name="country" autoComplete="country-name" list="contact-countries" placeholder="Select or enter your country" required className={field} /><datalist id="contact-countries">{countries.map(country => <option key={country} value={country} />)}</datalist></label>
        <label className="text-sm font-medium text-slate-300">Phone Number<input name="phoneNumber" type="tel" autoComplete="tel" placeholder="+91 555 000 0000" required maxLength={30} className={field} /></label>
        <label className="text-sm font-medium text-slate-300">Email Address<input name="email" type="email" autoComplete="email" placeholder="john@example.com" required className={field} /></label>
        <label className="text-sm font-medium text-slate-300">Select Service<select name="service" required defaultValue="" className={`${field} scheme-dark`}><option value="" disabled>Choose a service</option>{services.map(service => <option key={service} className="bg-slate-950">{service}</option>)}</select></label>
      </div>
      <label className="block text-sm font-medium text-slate-300"><span className="flex justify-between gap-4"><span>Additional Requirements (If any)</span><span className="text-xs text-slate-500">{requirements.length}/500</span></span><textarea name="additionalRequirements" rows={4} maxLength={500} value={requirements} onChange={event => setRequirements(event.target.value)} placeholder="Tell us briefly about your needs..." className={`${field} resize-y`} /></label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"><input type="checkbox" name="marketingConsent" className="mt-1 h-5 w-5 shrink-0 accent-cyan-400" /><span>I agree to receive marketing communications from Aynzenix via email, WhatsApp, and other relevant channels, and I understand that I may withdraw my consent at any time.</span></label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"><input type="checkbox" name="privacyConsent" required className="mt-1 h-5 w-5 shrink-0 accent-cyan-400" /><span>I declare that I have carefully read and fully understood the <a href="https://www.aynzenix.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">Aynzenix Ltd Privacy Policy</a>. <span className="text-red-400">*</span></span></label>
      <button type="submit" className="w-full cursor-pointer rounded-xl bg-white px-6 py-4 font-bold text-black transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">Submit Your Enquiry <span aria-hidden="true">↗</span></button>
      <p className="text-center text-xs leading-relaxed text-slate-400">This form opens your email app so you can send your enquiry to our team.</p>
      <p role="status" className="text-sm text-cyan-300">{status}</p>
    </form>
  );
}
