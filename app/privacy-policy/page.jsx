import LegalPage from '../../components/legal/page';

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

export default function PrivacyPolicyPage() {
  return <LegalPage route="/privacy-policy" title="Privacy Policy" intro={intro} sections={sections} />;
}
