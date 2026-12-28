import SiteFrame from '../../components/site-frame';
import EnquiryForm from '../../components/contact/enquiry-form';
import Extra from '../../components/sections/only/contact';

export const metadata = { title: 'Contact Us | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/contact">
      <main className="bg-[#050707] text-white [background-image:radial-gradient(ellipse_at_20%_20%,#003c401f,transparent_55%)]">
        <section aria-labelledby="contact-heading" className="px-5 pt-[clamp(48px,7vw,100px)] pb-12 text-center">
          <p className="mb-4 text-xs font-semibold tracking-[.2em] text-cyan-400 uppercase">Contact Aynzenix</p>
          <h1 id="contact-heading" className="text-[clamp(36px,5vw,68px)] leading-[1.08] font-bold tracking-[-.04em]">Let&apos;s Build <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Together</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-[clamp(15px,1.4vw,18px)] leading-relaxed text-slate-400">Tell us about your requirements, and our specialists will get back to you with the perfect solution.</p>
          <a href="#contact-enquiry" className="mt-6 inline-block text-sm text-cyan-400 underline underline-offset-4">Tell us what you need ↓</a>
        </section>
        <section id="contact-enquiry" aria-label="Enquiry form" className="scroll-mt-[130px] px-5 pt-4 pb-[clamp(48px,7vw,96px)]"><EnquiryForm /></section>
        <section aria-labelledby="contact-information" className="border-y border-white/10 bg-white/[.02] px-5 py-[clamp(40px,6vw,80px)]">
          <div className="mx-auto max-w-5xl">
            <h2 id="contact-information" className="text-3xl font-semibold tracking-tight">Contact Information</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <a href="mailto:sales@aynzenix.com" className="rounded-2xl border border-white/10 p-7 transition-colors hover:border-cyan-400/50"><span className="text-xs tracking-widest text-cyan-400 uppercase">Sales & enquiries</span><span className="mt-3 block text-[clamp(18px,2vw,26px)]">sales@aynzenix.com ↗</span><span className="mt-3 block text-sm text-slate-400">Discuss your platform, brokerage or next project.</span></a>
              <a href="mailto:query@aynzenix.com" className="rounded-2xl border border-white/10 p-7 transition-colors hover:border-cyan-400/50"><span className="text-xs tracking-widest text-cyan-400 uppercase">General questions</span><span className="mt-3 block text-[clamp(18px,2vw,26px)]">query@aynzenix.com ↗</span><span className="mt-3 block text-sm text-slate-400">Get in touch with the Aynzenix team.</span></a>
            </div>
          </div>
        </section>
        <section aria-labelledby="contact-next" className="px-5 py-[clamp(48px,7vw,96px)]">
          <div className="mx-auto max-w-5xl">
            <h2 id="contact-next" className="text-3xl font-semibold tracking-tight">What happens next?</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {[['We listen', 'We review your requirements and understand what you want to build.'], ['We connect', 'The right specialist talks through your goals and current setup.'], ['We plan', 'Together, we outline a solution and the next steps.']].map(([title, description], index) => <li key={title} className="border-t border-white/15 pt-5"><span className="text-sm text-cyan-400">0{index + 1}</span><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p></li>)}
            </ol>
          </div>
        </section>
        <Extra />
      </main>
    </SiteFrame>
  );
}
