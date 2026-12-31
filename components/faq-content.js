// Questions and answers for each page, taken word for word from the approved page content documents.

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

export const aynxMarket = [
  ["What is a multi market trading platform?", "A multi market trading platform lets traders access several asset classes, such as currencies, indices, commodities and digital assets, from a single login and screen. AynX Market is built this way, so users do not need separate tools for each market."],
  ["Can you trade forex and crypto on one platform?", "Yes. With a platform like AynX Market, traders can view currency pairs and cryptocurrencies side by side, keep them in shared watchlists and place orders from the same workspace. Trading carries risk, so users should understand each market first."],
  ["What are digital assets in trading?", "Digital assets are tradable instruments that exist in digital form, most commonly cryptocurrencies such as Bitcoin and Ethereum. They usually trade around the clock and can move sharply in price."],
  ["What is AynX Market?", "AynX Market is an all in one trading platform that brings charts, news, watchlists and orders into one online trading workspace. It is designed for brokers who want their clients to see every market clearly without switching tools."],
  ["Which markets can traders access on a global markets trading platform?", "On AynX Market, traders can follow currency pairs, stock indices, commodities and digital assets. This makes it a forex crypto and indices trading platform, so users can trade forex indices and digital assets in one workspace."],
  ["Does AynX Market offer a trading platform with market watchlist features?", "Yes. Traders can create separate lists for each strategy, session or theme and switch between them quickly. Each list saves the symbols they care about, so the right markets are ready every time they log in."],
  ["Can I customize the trading workspace?", "Yes. AynX Market is a customizable trading workspace, so you can change the layout, choose which markets each client group sees and connect pricing feeds from your own liquidity partners."],
  ["How does an AI powered market analysis platform help traders?", "An AI powered market analysis platform summarises what changed in the markets and highlights the moves worth a closer look. This saves time and helps traders decide what to review first, though it does not replace their own judgement."],
  ["Can traders follow prices in real time?", "Yes. AynX Market works as a platform to track global markets in real time, so prices, charts and news update together on one screen. Quotes come from the pricing feeds you connect."],
  ["Is AynX Market suitable for beginners and professionals?", "Yes. As a forex and crypto trading platform with plain labels and flexible layouts, it can offer a simple starting screen for beginners and a richer market analysis platform view for experienced traders."],
];

export const sirix = [
  ["What is Sirix trading platform?", "The Sirix trading platform is a multi-asset platform with built-in social trading. Brokers launch the Sirix platform under their own brand, so clients see the broker's name, not ours."],
  ["Who developed Sirix?", "Leverate, a trading technology company, developed Sirix. Many brokers search for Leverate Sirix when they want a social, white label trading solution."],
  ["Which brokers use Sirix?", "Forex and CFD firms of different sizes use it. Sirix for brokers works for new start-ups and established companies, and we can share setups that match your model. Sirix white label for forex brokers is the most common choice."],
  ["Sirix vs MT5: which one is better?", "Sirix vs MT5 depends on your clients. The Sirix trading platform is built around community and a web-first, branded experience, while MT5 is known for deep charting and expert advisors. Many brokers offer both."],
  ["Does Sirix support social trading?", "Yes. Sirix social trading lets clients follow, discuss and optionally copy other traders. The Sirix trading platform with social trading keeps every account and every risk limit under the client's control."],
  ["Is Sirix available on web and mobile?", "Yes. Sirix WebTrader runs in the browser with no download, and the Sirix web and mobile trading platform gives clients the same community on phone and desktop."],
  ["What is Sirix white label?", "Sirix white label means you launch the platform under your own logo, colours and domain. You keep the client relationship while we handle the technology."],
  ["Can prop firms use Sirix?", "Yes. A Sirix platform for prop firms can combine visible trader activity with account limits, so firms keep clear control over how each trader performs."],
  ["What is the Sirix white label price?", "Sirix white label price depends on your setup, such as branding, modules and client volume. Share your plan with our team, and we will send a clear quote."],
  ["Can I see a Sirix platform demo?", "Yes. Request a Sirix platform demo and our team will show you the client view, the follower tools and the broker controls in one live walkthrough."],
];

export const ark = [
  ["What is Ark Trader?", "Ark Trader is a brokerage trading system from Ark Technologies. This Ark Technologies trading platform gives brokers trader terminals, dealer tools and back-office controls in one package, so they do not need to join several separate systems together."],
  ["What is the Ark trading platform, and who is it for?", "The Ark trading platform is built for forex, CFD and multi-asset firms that want their own branded service. It is an Ark trading platform for brokers who want one dependable system for dealing, risk, clients and support."],
  ["Is Ark Trader good for brokers?", "Yes, if you want an enterprise trading platform with your own branding and room to grow. Many brokers value its all-in-one design. As an enterprise grade trading platform for brokerages, it works best when your workflow is clear before launch."],
  ["Ark Trader vs MT5: which one should I choose?", "It depends on your goals. MT5 is a widely known multi-asset platform, while the Ark Trader platform focuses on a complete, brandable brokerage package. Aynzenix supports both, so we can compare them against your needs."],
  ["What is Ark Trader white label?", "Ark Trader white label means you run the platform under your own name, logo and colours. Ark Trader white label for brokers is ideal for firms that want a recognised system without building technology from scratch."],
  ["What is the Ark Trader white label price?", "The Ark Trader white label price depends on your modules, regions, licence model and support level. Share your plans with Aynzenix, and we will prepare a clear quote for your Ark trader setup."],
  ["Is there an Ark Trader mobile app?", "Yes. The Ark Trader mobile app lets clients trade from phones and tablets, and brokers can offer it under their own brand. Desktop and web terminals are available too, so clients can switch devices freely."],
  ["How does Ark Trader platform setup work?", "Ark Trader platform setup starts with a workshop about your teams and workflows. We then configure accounts, markets, payments and permissions, test them with your staff, and train everyone before launch."],
  ["Can I see an Ark Trader demo before I decide?", "Yes. Request an Ark Trader demo and we will show you the trader terminals, the dealer tools and the admin controls. You can ask questions and test how the Ark trading platform fits your brokerage."],
  ["Why choose Aynzenix for an Ark Trader launch?", "Aynzenix helps you set up, brand and run your enterprise trading platform. Our team supports every Ark Trader step, from first workshop to later expansion, so your brokerage keeps growing on a stable base."],
];

export const mt5 = [
  ["What is MT5 white label?", "An MT5 white label, also called a MetaTrader 5 white label, lets a brokerage offer MT5 under its own brand while running on a licence holder’s server."],
  ["How much does MT5 white label cost?", "MT5 white label cost depends on setup scope, monthly platform fees, liquidity, CRM, plugins and support. Ask for an itemised quote covering both one-off and recurring charges."],
  ["MT4 vs MT5 for brokers: which is the better choice?", "MetaTrader 5 for brokers is the newer option. It is an MT5 multi asset platform with netting and hedging, while MT4 suits firms with established MQL4 tools. The MT5 trading platform needs MQL4 robots rewritten in MQL5."],
  ["How do brokers get MT5?", "To start a brokerage with MT5, you either license a server from MetaQuotes or work through an MT5 white label provider. Eligibility and approval requirements apply."],
  ["What is the difference between MT5 white label and full license?", "In the MT5 main label vs white label comparison, a main label holds the server licence and controls configuration. A white label shares that holder’s infrastructure, with lower commitment and less control."],
  ["What does grey label MT5 mean?", "Grey label MT5 usually means your client groups sit on another broker’s server with limited branding and control. Check that the arrangement is permitted under the holder’s MetaQuotes agreement."],
  ["Can I get an MT5 platform with CRM and liquidity?", "Yes, an MT5 platform with CRM and liquidity can be planned as one project. An MT5 white label for forex brokers should state which CRM, liquidity providers and bridge are included."],
  ["Does your MT5 broker solution cover web and mobile?", "MT5 web and mobile trading for brokers lets clients follow markets and place orders from a browser or phone, alongside the desktop terminal."],
  ["Why choose Aynzenix for an MT5 platform for brokers?", "Aynzenix covers MT5 white label and brokerage setup, server configuration, liquidity bridge integration, plugins and automation."],
  ["Is a new MT5 white label still available?", "Industry reports say MetaQuotes has restricted new white labels since 2022, though it has not announced this publicly. Confirm availability for your company and jurisdiction in writing before committing."],
];

export const ctrader = [
  ["What is cTrader white label?", "A cTrader white label is a branded version of cTrader that runs on existing server infrastructure. You offer it to clients under your own name, without building a platform from scratch."],
  ["How much does cTrader white label cost?", "There is no single fixed price. The cTrader white label cost usually depends on the provider, setup work, monthly fees, trading volume and extra services. Ask for an itemised written quote."],
  ["Is cTrader an ECN platform?", "cTrader is trading software designed to support ECN and STP execution. It is not a liquidity venue by itself. How a cTrader ECN platform behaves depends on your liquidity and execution setup."],
  ["cTrader vs MT5 for brokers: which is better?", "Neither wins for everyone. In the cTrader vs MT5 for brokers decision, cTrader offers C# and Python automation with clear market depth, while MT5 uses MQL5 and has a large, familiar user base. Many brokers offer both."],
  ["Why choose a cTrader platform for brokers?", "A cTrader platform for brokers combines a modern interface, depth of market, automation and copy features, making cTrader for brokers a practical way to serve active and newer traders."],
  ["How do I start a forex brokerage with cTrader?", "To start a forex brokerage with cTrader, arrange your company and any required licence, then set up banking, payments, liquidity and a client area. Finally, brand, test and launch the platform."],
  ["What should I check in a cTrader white label provider?", "A reliable cTrader white label provider should explain its authorisation, fees, server setup, support hours and contract terms in writing before you commit."],
  ["Is a cTrader white label demo available?", "You can request a cTrader white label demo from our team to review branding options, the trading screens and management tools before making a decision."],
  ["Does it support automated and copy trading?", "Yes. cTrader with copy trading and algo trading lets clients follow strategy providers or run cBots. Availability can depend on broker settings and local regulations."],
  ["Who is a cTrader white label for forex brokers suited to?", "A cTrader white label for forex brokers suits startups and established firms wanting a cTrader broker solution. As a cTrader trading platform with depth of market, it also fits those seeking an ECN trading platform for brokers."],
];

export const ntrader = [
  ["What is nTrader?", "nTrader is a professional trading workspace that Aynzenix helps brokerages adopt, with layouts and branding arranged around their business."],
  ["What makes the nTrader platform for brokers useful?", "It is designed around broker roles, so dealers, account managers and partners can each work from a view suited to their tasks."],
  ["Can clients use the nTrader trading platform under our brand?", "Yes. An nTrader white label lets your brokerage present the workspace with its own identity."],
  ["Who should consider nTrader white label for forex brokers?", "It suits new and growing firms that want a branded terminal without building one from the ground up."],
  ["How does nTrader white label software differ from building your own?", "You start with existing nTrader forex software and configure it, instead of funding and maintaining a new codebase."],
  ["What happens during nTrader platform setup?", "We learn your requirements, configure accounts and branding, let your team rehearse, then support you as clients arrive."],
  ["Are nTrader CRM and back office functions available?", "nTrader can sit alongside AynX Core, our back office for brokerages. Tell us your CRM requirements so we can confirm the right scope."],
  ["What is the nTrader white label price, and is there an nTrader demo?", "Pricing depends on your requirements, so contact sales for a quote. You can also ask for a demo so your team can test everyday tasks."],
  ["nTrader vs MT5: which should a broker choose?", "MT5 is MetaQuotes’ widely known multi-asset platform with MQL5 automation. Compare it with nTrader on client habits, branding, integrations, cost and the experience of using each demo."],
  ["What is the nTrader vs NinjaTrader difference?", "They are separate products. NinjaTrader is known mainly for futures trading and C#-based NinjaScript, while nTrader is offered here as a white label workspace for brokerages. Aynzenix describes it as a high performance trading platform for brokers."],
];

export const marketService = [
  ["What is included in trading platform support?", "Our trading platform support services include configuration, upkeep, fault resolution, staff guidance and documented updates. The exact scope is confirmed in your agreement."],
  ["What does the trading platform setup service involve?", "We arrange instruments, watchlists, branding and access roles, then review everything with you before launch."],
  ["How does trading platform onboarding for brokers work?", "Support, sales and management teams each receive practical walkthroughs matched to their daily duties."],
  ["How to migrate to a new trading platform?", "Audit your current data, map accounts and symbols, rehearse the transfer, verify results and then schedule the switch. Our trading platform migration service can plan these steps with you."],
  ["Why outsource trading platform management?", "Outsourced trading platform administration frees your staff from routine chores and gives you specialist help without building every skill in-house."],
  ["What does trading platform maintenance cover?", "It covers periodic price and symbol checks, updates and minor repairs, each recorded for reference."],
  ["Is trading platform customization possible after launch?", "Yes. Ideas are trialled separately and go live only once you approve them."],
  ["Can I get 24/7 technical support for trading platforms?", "Coverage hours depend on the plan you choose. Tell us when your traders are active, and we will confirm what trading platform technical support we can offer."],
  ["How is trading platform support pricing decided?", "Quotes reflect the tasks, coverage hours, level of customization and size of your operation. Contact us for a tailored estimate."],
  ["What is the AynX Market Service?", "It is Aynzenix’s offering of managed trading platform services for brokers who use, or plan to adopt, AynX Market. Existing users need not switch software, and AynX Market support requests are accepted only from people you nominate."],
];

export const mt5Service = [
  ["How to set up an MT5 server for a broker?", "Secure a licence from MetaQuotes, choose MetaTrader 5 server hosting, install the components, then define groups, symbols and permissions. Connect price feeds and test on demo. An MT5 server setup service can guide each stage."],
  ["What does an MT5 administrator do?", "An administrator maintains groups, symbols, access rights, sessions and backups, and watches server health. Our MT5 administration service covers these duties, so MT5 server management does not rest on one employee."],
  ["How to migrate from MT4 to MT5?", "Audit your data, map old settings to new ones, rehearse, then switch at a quiet hour. Open positions and MT4 add-ons need special planning. An MT4 to MT5 migration service handles this in order."],
  ["How to connect MT5 to a liquidity provider?", "Agree terms with the provider, obtain connection credentials, configure a gateway or bridge, map symbols and set routing rules. Test fills before launch. This is the core of MT5 bridge integration and MT5 gateway and liquidity bridge setup."],
  ["What affects MT5 server setup cost?", "Server locations, redundancy, number of symbols, migration work and integrations all influence the figure. Licence fees are separate and come from MetaQuotes."],
  ["Do you provide MT5 hosting for brokers?", "Tell us your client regions and current arrangement. We will recommend an MT5 hosting for brokers setup and explain which parts we can run."],
  ["Can you build custom features?", "Yes, MT5 plugin development can address needs the standard platform does not. We scope custom MT5 plugins for brokers and test each before release."],
  ["Which systems can link through the Manager API?", "MT5 Manager API integration can connect CRMs, client portals, reporting tools and payment workflows, subject to your permissions."],
  ["Is help available for dealers and staff?", "Our MT5 technical support assists with platform queries, and MT5 dealing desk support covers settings, routing and order reviews."],
  ["Why choose outsourced MT5 server management?", "It gives you specialist cover without hiring a full in-house team. MT5 server administration for forex brokers includes monitoring, documented changes and planned maintenance."],
];

export const ctraderService = [
  ["How to set up cTrader for a brokerage?", "Start by arranging a licence with Spotware, the company behind cTrader. Next, define branding, instruments, account groups and permissions, connect pricing, and test on demo before going live. A cTrader setup service coordinates these stages for you."],
  ["What does cTrader support for brokers include?", "It typically covers configuration changes, symbol updates, staff guidance and issue follow-up. Our cTrader technical support gives each request a named owner."],
  ["How to integrate cTrader with a CRM?", "Decide which data must move, such as registrations, accounts, deposits and trading volume. Developers then link both systems using cTrader’s APIs, map the fields and test thoroughly. This cTrader CRM integration reduces manual entry."],
  ["How to connect cTrader to a liquidity provider?", "Choose a provider, agree commercial terms and confirm connectivity, commonly through FIX or a bridge. Then map symbols, set routing rules and test execution. Our cTrader liquidity integration for brokers follows this sequence."],
  ["What is cTrader Open API integration used for?", "It lets external applications work with cTrader accounts and market data after user authorisation. It can power custom dashboards, tools and automated workflows as part of a wider cTrader integration service."],
  ["What do cTrader administration and server management involve?", "cTrader administration covers accounts, groups, symbols and user rights. cTrader server management, in our scope, means maintaining server-side settings and coordinating changes; core hosting arrangements depend on your Spotware agreement."],
  ["What happens during cTrader back office setup?", "We help organise staff roles, client groups, commissions and reports so operations, dealing and finance teams know where to work."],
  ["Is MT5 to cTrader migration possible?", "Yes, with planning. Client records and account settings can be transferred, while open positions, trade history and Expert Advisors need separate handling. EAs must be rewritten as cBots."],
  ["Do you provide a cTrader cBot development service?", "Yes. We turn your trading rules into C# cBots, then test them on demo accounts. No automated strategy guarantees profit."],
  ["What is the cTrader setup cost for brokers?", "There is no universal figure. The total depends on licensing, branding, integrations, migration needs and ongoing support. Send us your requirements for an itemised quotation."],
];

export const oneZero = [
  ["What is oneZero Hub?", "The oneZero Hub is a central engine that connects trading platforms to price sources. It handles quote collection, pricing, order routing and risk controls in one place."],
  ["What is a liquidity bridge in forex?", "A liquidity bridge is software linking a broker’s trading platform with external liquidity. It carries prices to traders and sends their orders out for execution."],
  ["How does oneZero liquidity bridge work?", "The oneZero liquidity bridge receives quotes from providers, applies your pricing rules and publishes rates to the platform. When a client trades, it routes the order according to your conditions and returns the result."],
  ["What does a oneZero bridge setup include?", "A typical oneZero bridge setup covers flow planning, platform connection, provider sessions, symbol mapping, routing rules and testing before go-live."],
  ["Do you offer both a oneZero MT4 bridge and a oneZero MT5 bridge?", "Yes. We plan the oneZero MT4 bridge and oneZero MT5 bridge around your server, symbols and account groups. The oneZero MT5 gateway configuration is tested before real orders pass through it."],
  ["How does oneZero liquidity aggregation help brokers?", "oneZero liquidity aggregation combines quotes from several sources into one feed. This can improve pricing and market depth, and gives you backup if one source drops. To connect liquidity providers with oneZero, we set up and test each session separately."],
  ["What is involved in oneZero hub setup for forex brokers?", "The oneZero hub setup for forex brokers includes defining instruments, pricing, routing and exposure limits. A oneZero risk management setup decides which flow is hedged externally and which stays in-house."],
  ["How much is the oneZero bridge cost?", "The oneZero bridge cost depends on your platforms, trading volume, number of providers and support needs. Vendor licence fees and our service fees should be quoted separately, so ask for both."],
  ["oneZero vs PrimeXM: which should I choose?", "In the oneZero vs PrimeXM decision, both are established options for bridging and aggregation. Compare them on provider connectivity, hosting location, reporting, pricing and your team’s familiarity. The better choice depends on your business model."],
  ["What happens after oneZero integration is complete?", "Our oneZero support services continue after oneZero integration. They include oneZero bridge maintenance and monitoring, such as checking connections, reviewing rejected orders and updating rules when your needs change."],
];

export const primeXm = [
  ["What is PrimeXM XCore?", "PrimeXM XCore is an aggregation and order management engine. It links trading platforms with liquidity sources and gives brokers control over pricing, execution and risk."],
  ["How does PrimeXM XCore work?", "XCore collects provider prices, applies your markups and sends the resulting feed to your platform. Incoming orders follow your routing rules, then confirmations travel back."],
  ["What is liquidity aggregation in forex?", "It means combining price quotes and market depth from several providers into one stream. PrimeXM liquidity aggregation can widen your choice of prices, though results depend on your providers and settings."],
  ["What does a PrimeXM XCore setup for forex brokers include?", "A PrimeXM XCore setup usually covers symbol mapping, provider sessions, markups, routing rules, alerts and testing. The exact scope follows your platforms and business model."],
  ["What is the difference between the PrimeXM bridge and the PrimeXM MT5 gateway?", "The PrimeXM bridge for MT4 and the MT5 Gateway both carry orders to XCore. PrimeXM MT4 bridge configuration involves a server plugin, while separate feeders deliver prices to MT4 and MT5."],
  ["Can XCore handle both A book and B book orders?", "Yes. XCore order routing A book B book rules can be set by group, account or instrument, so different client flows are treated differently."],
  ["How do you connect liquidity providers to XCore?", "To connect liquidity providers to XCore, confirm your commercial agreement, exchange session details, map symbols and test fills. This PrimeXM integration work should finish before live trading."],
  ["Does PrimeXM hosting matter for execution speed?", "Yes, distance affects delay. PrimeXM hosting and other low latency hosting for forex brokers place systems near providers, but provider response times and configuration matter too."],
  ["What is the PrimeXM XCore cost?", "PrimeXM XCore cost is generally quoted individually. Volume, connections, hosting and support needs can all affect it, so ask for a written breakdown of vendor fees and service charges."],
  ["PrimeXM vs oneZero vs Centroid: which should you choose, and who maintains it?", "All three offer aggregation and bridging technology. Compare integrations, pricing, hosting and support against your needs. If you choose XCore, our PrimeXM support services can include PrimeXM XCore monitoring and maintenance."],
];

export const home = [
  ["What does a trading technology provider do?", "A trading technology provider supplies the systems a brokerage runs on, such as terminals, back-office tools, liquidity connections and integrations. Aynzenix, for example, offers these as separate products or as a launch package."],
  ["What software does a brokerage need?", "Most brokerages need a client terminal, a CRM or back office, liquidity connectivity, payment integrations, risk controls and reporting. Good trading software for brokers lets these parts share data."],
  ["How to choose a trading technology provider?", "Compare asset coverage, reliability, security, integration options, support hours, pricing and contract terms. Ask for a live demo. A brokerage technology provider should also explain who handles upgrades and outages."],
  ["What is brokerage software?", "Brokerage software is the set of programs used to open accounts, take orders, manage funds and monitor risk. A brokerage software company may sell individual modules or a complete suite."],
  ["What is Aynzenix?", "Aynzenix, operating as Aynzenix Technology Limited, is a trading technology company offering turnkey setups, products, platforms and technical services for brokers and exchanges."],
  ["Does Aynzenix work with both forex and crypto businesses?", "Yes. As a forex technology provider with crypto offerings too, it aims to serve as a trading platform provider for forex and crypto brokers, with options for exchanges as well."],
  ["What is a turnkey brokerage technology partner?", "A turnkey brokerage technology partner helps assemble and launch the core systems together. Such end to end brokerage technology solutions can reduce the number of vendors you manage. Licensing and compliance requirements should be confirmed separately."],
  ["Is there all in one brokerage software for new brokers?", "Turnkey packages combine a platform, back office and connectivity. When considering all in one brokerage software for new brokers, check exactly which modules and fees are included."],
  ["Why does multi asset trading technology matter?", "Multi asset trading technology lets clients access currencies, shares, crypto, commodities and indices in one place. It is a useful part of wider fintech solutions for brokers."],
  ["What trading infrastructure for online brokers does Aynzenix offer, and is there AI support?", "Trading infrastructure for online brokers from Aynzenix includes terminals, AynX Core, AynX Connect and liquidity services. The site also presents an AI trading companion platform for market context; it should not be treated as financial advice."],
];
