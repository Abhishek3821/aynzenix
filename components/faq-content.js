// Questions and answers for each page, taken word for word from the "Aynzenix Page Content" document.

export const forex = [
  ["How do you start a forex brokerage?","Define your target market, choose a jurisdiction and seek legal advice on licensing. Then arrange banking, payments, liquidity, a trading platform and a CRM. Test everything before accepting clients."],
  ["How much does it cost to start a forex brokerage?","It varies widely. Budget for licensing, regulatory capital, technology, liquidity, payments, staff and marketing. A white label forex broker price covers only part of that total, so ask what is included."],
  ["What is a white label forex broker?","It is a brokerage that offers trading technology built by another company under its own brand."],
  ["What licence do you need to start a forex brokerage?","It depends on where your company is based, where your clients live and how you handle trades and funds. Examples of regulators include the FCA in the UK, CySEC in Cyprus and ASIC in Australia. Confirm your requirements with a qualified adviser."],
  ["What is the difference between turnkey and white label?","A white label gives you a provider’s platform under your brand. A turnkey package is broader and can add CRM, liquidity, integrations and launch support. Terms differ between providers, so compare the scope."],
];

export const exchange = [
  ["How do you start a crypto exchange?","Choose your market and business model, then get legal advice on licensing. Arrange technology, custody, liquidity, payments, identity checks and support. Test security and operations before opening."],
  ["How much does it cost to build a crypto exchange?","There is no single price. Budget for software, integrations, security testing, licensing, legal work, liquidity, staff and marketing. Ask each provider what its quote includes."],
  ["What is a white label crypto exchange?","It is exchange technology built by a provider and offered to users under your brand."],
  ["How long does it take to launch a crypto exchange?","It depends on licensing, banking, integrations and custom work. A defined first release is usually quicker to deliver than a fully custom build."],
  ["How do crypto exchanges get liquidity?","Common sources include market makers, links to other exchanges or liquidity providers, and orders from their own users."],
];

export const cryptoBroker = [
  ["How do you start a crypto brokerage?","Define your market and business model, then get legal advice on licensing. Arrange a trading platform, liquidity, custody where needed, payments, identity checks and support. Test everything before launch."],
  ["What is the difference between a crypto broker and a crypto exchange?","An exchange matches buyers with sellers in its market. A broker is an intermediary that quotes prices or passes client orders to other venues or liquidity providers."],
  ["How do crypto brokers make money?","Usual sources are spreads, commissions, overnight financing on leveraged positions and service fees. The mix depends on the products offered and the rules that apply."],
  ["Do crypto brokers need a license?","In many countries, yes. Requirements depend on where you operate, where clients live and what you offer. Some products are restricted: in the UK, firms may not sell crypto CFDs to retail consumers. Get qualified legal advice before launch."],
];

export const liquidity = [
  ["What is a liquidity provider in forex?","It is a firm that supplies buy and sell prices and is ready to trade at them. Banks, non-bank trading firms and prime of prime brokers can fill this role."],
  ["How do you choose a liquidity provider for a broker?","Compare regulation, instruments, depth, execution quality, total cost, technology and support. Test with a demo feed and read the contract terms."],
  ["What is the difference between a liquidity provider and a market maker?","The terms overlap. A market maker quotes both sides and takes the other side of trades. A liquidity provider is the wider term for a source of tradable prices, including firms that pass orders on."],
  ["What is prime of prime liquidity?","A prime of prime uses its own prime brokerage relationships to give smaller brokers access to institutional pricing they may not get directly."],
  ["How do brokers connect to liquidity providers?","Usually through a FIX API or a bridge that links the trading platform to one or more price sources."],
];

export const trader = [
  ["What is a white label trading platform?","It is white label trading software built by a technology provider and offered to your clients under your brokerage’s brand."],
  ["Can we offer more than currency pairs?","Yes. Metals, indices, energies and digital assets can join forex, subject to what your liquidity setup provides."],
  ["Will clients see the Aynzenix name?","No. Traders see your name, logo and colours, including on your app store listings."],
  ["Can we keep our existing tools?","AynX Connect handles integrations with tools you already use. AynX Core covers client and account management."],
  ["What should we bring to the first call?","Your brand assets, preferred domain, target instruments and a note of your current back office."],
];

export const copy = [
  ["What is copy trading software?","It is software that repeats one trader’s orders in other accounts, based on settings each follower chooses."],
  ["How does copy trading work for brokers?","You choose which traders your clients can follow. A client picks one, sets their limits, and from then on the trades are copied into their account automatically. You can earn from spreads, commissions or fees."],
  ["What is the difference between copy trading and social trading?","Social trading is about sharing ideas and seeing what others do. Copy trading goes further and places their trades in your account."],
  ["Copy trading vs PAMM: which is better?","Neither suits everyone. Copy trading keeps funds and controls in each follower’s account. PAMM pools investors’ money under one manager and shares results by percentage."],
];

export const pamm = [
  ["What is a PAMM account?","A PAMM (Percentage Allocation Management Module) account is a pooled trading arrangement. A money manager trades the combined funds, and each investor receives a proportional share of the results."],
  ["How does a PAMM account work?","Investors allocate money to a manager’s pool. The manager trades it as one account, and the system gives each investor a portion of the profit or loss that matches their share of the pool. Agreed fees are then applied."],
  ["What is the difference between PAMM and MAM?","PAMM divides results by each investor’s percentage of the pool. MAM (Multi-Account Manager) places trades across separate accounts and usually allows more allocation methods, such as lot-based or custom risk settings."],
  ["How do brokers earn from PAMM accounts?","Brokers typically earn from spreads, commissions and swaps on the manager’s trading volume. Some also take a portion of performance or management fees, depending on the agreed terms and local rules."],
  ["Is PAMM trading safe?","No trading is risk-free. Investors can lose some or all of their money, and past performance does not guarantee future returns. Check the broker’s regulation, the manager’s drawdown history, the fees and the withdrawal terms before investing."],
];

export const core = [
  ["What is forex back office software?","It is the system a brokerage uses behind the trading screen to manage clients, verification, funding, accounts, partners and reporting."],
  ["What is the difference between forex CRM and back office?","A CRM focuses on relationships: leads, conversations and follow-ups. A back office handles operations such as approvals, accounts and funding records. AynX Core brings both into one workspace."],
  ["Why does a broker need a back office system?","It gives teams a shared record, clear ownership and a history of decisions. This reduces duplicated work and missed requests."],
  ["What features should a forex CRM have?","Look for client profiles, lead ownership, document checks, funding workflows, partner tracking, role permissions, reporting and trading platform connections."],
];

export const connect = [
  ["What is a trading API?","It is an interface that lets software exchange trading information, such as prices, orders, positions and account details, under defined rules."],
  ["How do brokers integrate a trading platform with CRM?","They map client and account fields, connect both systems through APIs or middleware, set the events that trigger updates and test them before launch."],
  ["What is FIX API in trading?","FIX stands for Financial Information eXchange. It is a messaging standard widely used to send orders, execution reports and market data between trading firms."],
];

export const mam = [
  ["What is a MAM account?","It is a managed arrangement in which a money manager trades for several separate investor accounts from a master account."],
  ["How does a multi account manager work?","The manager places an order on the master account. The system divides or replicates it across linked accounts using the chosen allocation method."],
  ["MAM vs PAMM vs Copy Trading: What Is the Difference?","MAM applies a manager’s trades to separate accounts with flexible sizing. PAMM shares results from a pool by percentage. Copy trading lets followers mirror a provider, usually with their own copy settings."],
  ["Who should use a MAM account?","It suits managers handling clients with different needs, and investors who want an individual account without placing trades themselves. Managed trading still carries risk, including loss of capital."],
];

export const about = [
  ["What is Aynzenix?","Aynzenix is a trading technology business offering brokerage products, platform services, integrations and turnkey solutions."],
  ["Who owns Aynzenix?","The business operates under the name Aynzenix Technology Limited. [Add owner, founder or parent company details.]"],
  ["Is Aynzenix a broker or a technology provider?","Aynzenix is a technology provider. It builds tools that brokerages and exchanges use to run their own businesses."],
];

export const careers = [
  ["How to get a job in fintech?","Pick the kind of work you enjoy, then make something that shows you can do it. Learn how financial products work, and shape each application around the company you’re writing to."],
  ["What jobs are available at a forex company?","More than you might think: sales, support, compliance, finance, marketing, platform administration and software development. It varies from one company to the next."],
  ["How to become an MT5 administrator?","Start with the basics of trading and IT operations. Then get to know MetaTrader server settings, groups, symbols and user permissions. Practising alongside someone experienced helps a lot."],
];

export const partnership = [
  ["How does a forex technology partnership work?","A partner refers clients, resells technology, integrates a service or helps deliver projects. Both sides agree responsibilities and payment before starting."],
  ["How to become a white label reseller?","Choose your market, speak with a provider about branding and resale rights, agree who supports clients and review the contract. Check any local legal requirements before selling."],
  ["What is the difference between an IB and a technology partner?","An introducing broker usually refers traders to a brokerage and earns from their activity. A technology partner works with the businesses that need software, through referrals, resale, integration or delivery."],
];
