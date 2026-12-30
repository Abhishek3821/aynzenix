import SiteFrame from '../../components/site-frame';

export const metadata = { title: 'Privacy Policy | Aynzenix' };

const intro = [
  'Aynzenix Technology Limited (“Aynzenix”, “we”, “us”) takes the safety of personal and business information seriously. This policy explains what we collect through our website and services, how we use it and how we look after it.',
  'As a financial technology company, we need to keep certain client information to meet our legal duties, verify who our clients are and monitor transactions.',
  'By using our services, you agree to the practices described in this policy.',
];

// Each block is a paragraph, or a list when it is an array.
const sections = [
  { id: 'collect', title: 'What we collect', blocks: [
    'We may collect your name, email address, phone number and the identity documents needed for compliance checks.',
    'For business clients, this may include company registration details, business contact information, and billing and payment details.',
    'When you use our website or services, we may also record IP addresses, device identifiers, system logs and login times.',
    'If you use our trading platforms or CRM systems, certain account and transaction information may be processed within that infrastructure.',
  ] },
  { id: 'use', title: 'How we use your information', blocks: [
    'We use it to:',
    ['provide our services and keep them running', 'set up and manage your account', 'meet legal requirements and monitor security', 'improve our systems', 'find and fix problems'],
    'We do not sell your data.',
  ] },
  { id: 'protect', title: 'How we protect it', blocks: [
    'We use security measures common in our industry, including encrypted data storage, cloud infrastructure, restricted staff access and continuous monitoring. These help protect your information against unauthorised access and misuse.',
  ] },
  { id: 'share', title: 'Who we share it with', blocks: [
    'We share information only where needed, for example with:',
    ['payment providers', 'companies that help us run our website', 'services that carry out compliance checks', 'police or other legal authorities, when required'],
    'These partners are required to keep your information confidential and secure.',
  ] },
  { id: 'keep', title: 'How long we keep it', blocks: [
    'We keep data for as long as needed to meet regulatory, security and contractual requirements. Some financial records may be kept for several years, depending on the laws that apply.',
  ] },
  { id: 'rights', title: 'Your rights', blocks: [
    'You can ask us to:',
    ['show you the information we hold about you', 'correct anything that is wrong', 'delete your information, where the law allows', 'transfer your information elsewhere'],
    'Send your request to the Aynzenix team that handles privacy matters.',
  ] },
  { id: 'changes', title: 'Changes to this policy', blocks: [
    'We may update this policy from time to time. The latest version will always be published on our website.',
  ] },
];

const shell = 'mx-auto grid max-w-[1320px] grid-cols-[minmax(230px,.42fr)_minmax(0,1fr)] gap-x-[clamp(32px,6vw,110px)] max-lg:grid-cols-1';
const edge = 'px-[clamp(20px,5vw,88px)]';

export default function PrivacyPolicyPage() {
  return (
    <SiteFrame route="/privacy-policy">
      <main className="bg-(--brand-paper) text-(--brand-ink)">
        <header className={`${edge} bg-(--brand-background) pt-[clamp(40px,8svh,84px)] pb-[clamp(48px,9svh,92px)] text-(--brand-text)`}>
          <div className={`${shell} gap-y-7`}>
            <h1 className="text-[clamp(42px,5vw,80px)] leading-[1] font-bold tracking-[-.045em] text-white">Privacy Policy</h1>
            <div className="grid max-w-[68ch] gap-4 text-[17px] leading-[1.65] text-[#d3cee0]">
              {intro.map((line, i) => <p key={line} className={i ? '' : 'text-[clamp(18px,1.45vw,22px)] leading-[1.55] text-white'}>{line}</p>)}
            </div>
          </div>
        </header>
        <div className={`${edge} pt-[clamp(40px,7svh,76px)] pb-[clamp(64px,10svh,120px)]`}>
          <div className={shell}>
            <nav className="sticky top-[134px] self-start max-lg:hidden" aria-label="Sections of this policy">
              <ul className="grid gap-1 border-l border-[#2a1a4024]">
                {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`} className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-[16px] leading-[1.35] text-[#55495f] transition-colors duration-200 hover:border-(--brand-primary) hover:text-(--brand-ink) focus-visible:outline-2 focus-visible:outline-(--brand-primary) motion-reduce:transition-none">{title}</a></li>)}
              </ul>
            </nav>
            <div className="grid gap-[clamp(36px,6svh,58px)]">
              {sections.map(({ id, title, blocks }) => (
                <section key={id} id={id} className="scroll-mt-[134px]" aria-labelledby={`${id}-title`}>
                  <h2 id={`${id}-title`} className="text-[clamp(26px,2.3vw,36px)] leading-[1.12] font-bold tracking-[-.035em]">{title}</h2>
                  <div className="mt-4 grid max-w-[68ch] gap-4 text-[17px] leading-[1.7] text-[#463b52]">
                    {blocks.map(block => Array.isArray(block)
                      ? <ul key={block[0]} className="grid list-disc gap-2 pl-6 marker:text-(--brand-primary)">{block.map(line => <li key={line} className="pl-1">{line}</li>)}</ul>
                      : <p key={block}>{block}</p>)}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
