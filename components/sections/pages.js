import * as Guide from './only/docs';
import * as Pair from './only/partnership';
import * as Read from './only/blogs';
import * as Join from './only/careers';
import * as Us from './only/about';
import * as Xm from './only/primexm';
import * as Zero from './only/onezero';
import * as Ct from './only/ctrader-service';
import * as Mt5 from './only/mt5-service';
import * as Market from './only/market-service';
import * as Link from './only/connect';
import { Arc, Checker, Columns, Corner, Corners, Cutword, Diagonal, Feature, Hub, Layers, Lenses, Letter, Mosaic, Numerals, Pills, Placard, Poster, Prints, Shelf, Stamps, Statement, Tabs, Ticket, Wave } from './kit';

export const connect = {
  route: '/products/aynx-connect', slug: 'connect', start: 'dark',
  colours: ['#0b1f2a', '#eef6f4', '#7fe3d0', '#ffd166', '#c7b8ff', '#ffb4a2'],
  sections: [
    [Diagonal, { h: 'The bridge between your systems.', lead: 'AynX Connect links your trading platform, back office and partner tools, so your team works in one flow instead of five windows.', actions: [['/contact', 'Plan a connection'], ['#connect-2', 'See what connects']], img: 'golden-gate', alt: 'A long red suspension bridge over blue water', at: 'object-[70%_50%]' }],
    [Link.Plugs, { h: 'Everything meets in the middle.', img: 'night-earth', alt: 'City lights on Earth at night', items: [['Trading platforms', 'Accounts, groups and trades.'], ['CRM', 'Clients and their history.'], ['Payments', 'Deposits and withdrawals.'], ['Liquidity', 'Prices and execution.'], ['Identity checks', 'Documents and approval.'], ['Partners', 'Referrals and rewards.']] }],
    [Link.Nested, { h: 'Four layers, one clear path.', lead: 'Each layer has one job. That makes a connection easier to understand, and easier to fix.', items: [['Your apps', 'What clients and staff see.'], ['Shared rules', 'Who may do what, and when.'], ['AynX Connect', 'Carries messages between systems.'], ['Your sources', 'Platforms, providers and records.']] }],
    [Checker, { h: 'Small gaps cost the most time.', imgs: ['typing', 'signing', 'shared-laptop', 'phone-code'], items: [['No double entry', 'A client added once is known everywhere.'], ['No guessing', 'Status travels with the request.'], ['No loose ends', 'A failed step is seen and tried again.']] }],
    [Link.Panorama, { h: 'Keep the tools you already like.', img: 'open-office', items: [['Start from today', 'We map what you use before we add anything.'], ['Change one piece', 'Swap a provider without rebuilding the rest.'], ['Stay in charge', 'Your data stays in systems you choose.']] }],
    [Link.Metro, { h: 'How a connection comes to life.', items: [['Map', 'List the systems, the people and the data.'], ['Agree', 'Write down who sends what, and when.'], ['Connect', 'Build it and try it with test accounts.'], ['Watch', 'Go live, then follow the first days closely.']] }],
    [Link.Dialogue, { h: 'What the systems say to each other.', lead: 'An example. A client pays in, and nobody on your team has to copy a number.', sides: ['Payment firm', 'AynX Core'], lines: [[0, 'A deposit has arrived for client 20418.'], [1, 'Thank you. The name matches our record.'], [1, 'Adding it to trading account 500218.'], [0, 'Marked as settled on our side.'], [1, 'Done. Finance and the client have been told.']] }],
    [Link.Ticker, { h: 'Made for the busy parts of the day.', lead: 'The moments your team repeats most are the first ones worth connecting.', items: [['Sign-up', 'A new client appears in your CRM.'], ['Funding', 'The deposit goes to the right account.'], ['New account', 'It opens with the settings you agreed.'], ['Password', 'A reset request reaches the platform.'], ['Report', 'Figures come from one place.'], ['Payout', 'Finance gets the full request.']], imgs: ['tap-phone', 'laptop-group', 'typing', 'handshake'] }],
    [Link.Film, { h: 'What it feels like, desk by desk.', lead: 'The same connection helps each team in its own way.', items: [['Support', 'Answers without switching screens.', 'interview'], ['Finance', 'Requests arrive complete.', 'planning-desk'], ['Sales', 'New clients are ready sooner.', 'cafe-laugh'], ['Technology', 'Fewer one-off scripts.', 'code-desk']] }],
    [Link.Diamonds, { h: 'Tell us what should talk to what.', lead: 'Bring a list of your systems, even a rough one. We will draw the first map together.', actions: [['/contact', 'Start the map'], ['/products/aynx-core', 'See AynX Core']], imgs: ['station', 'cables', 'laptop-group', 'circuit'] }],
  ],
};

export const marketService = {
  route: '/services/aynx-market-service', slug: 'market-service', start: 'light',
  colours: ['#0f2a26', '#f3f7ef', '#b7f06a', '#8fe0d2', '#ffe08a', '#f3b7d0'],
  sections: [
    [Market.Skyline, { h: 'AynX Market, looked after.', lead: 'You choose the markets and meet the clients. We help set up the workspace and keep it in good shape.', actions: [['/contact', 'Ask about the service'], ['/platforms/aynx-market', 'See AynX Market']], imgs: ['lake-city', 'pair-work', 'beach-dawn', 'window-meeting', 'coffee-desk'] }],
    [Market.Rings, { h: 'Three kinds of help.', lead: 'Take one, or let them work together.', items: [['Set up', 'Markets, watchlists and branding arranged around your clients.'], ['Look after', 'Regular checks, updates and small fixes.'], ['Improve', 'New ideas, tried in small steps.']] }],
    [Columns, { h: 'What we take off your plate.', items: [['Market lists', 'Instruments named and grouped so that clients find them.', 'lake-city'], ['Branding', 'Your colours, words and logo.', 'notebook-desk'], ['Access', 'The right view for each role.', 'glass-office'], ['Updates', 'Planned, then explained.', 'typing']] }],
    [Market.Lines, { h: 'Good service is easy to recognise.', lead: 'These four habits shape how we work with your team.', items: [['Plain answers', 'No jargon where a simple word will do.'], ['One thread', 'Each request stays in one place until it is done.'], ['Fair warning', 'You hear about a change before your clients do.'], ['Clean notes', 'What we changed, and why, is written down.']] }],
    [Market.Slant, { h: 'Around one workspace, three views.', items: [['Your clients', 'A calm place to follow their markets.', 'phone-laptop'], ['Your team', 'Settings they understand and can explain.', 'window-meeting'], ['Our side', 'People who know how it was set up.', 'pair-work']] }],
    [Market.Funnel, { h: 'From a question to a better workspace.', lead: 'Every request passes through the same four steps.', items: [['You ask', 'A question, a problem or an idea.'], ['We look', 'The cause first, then the cure.'], ['We try it', 'Away from live clients.'], ['You approve', 'Nothing goes live without your yes.']] }],
    [Market.Notebook, { h: 'Your team learns it too.', lead: 'A workspace is only as good as the people who can explain it. We walk your team through it in their own words.', img: 'sticky-notes', alt: 'A team arranging coloured notes on a wall', items: [['For support', 'Common questions and short answers.'], ['For sales', 'What to show first.'], ['For managers', 'What to check each week.']] }],
    [Market.Month, { h: 'A month of looking after.', lead: 'An example plan for one market workspace. We agree the real one with you.', jobs: [['Check prices', [1, 6, 11, 16]], ['Review lists', [3, 13]], ['Small fixes', [8, 9, 18]], ['Talk it over', [5, 20]]] }],
    [Market.OpenAnswers, { h: 'Asked before we begin.', items: [['Do we need to change platform?', 'No. The service is for brokers who use AynX Market, or plan to.'], ['Who can ask for a change?', 'You name the people. We only act on requests from them.'], ['Can we start with one task?', 'Yes. A tidy market list is a common first job.'], ['Will clients notice?', 'They should notice the result, not the work. Larger changes are announced in advance.'], ['What if we disagree with an idea?', 'Then it does not happen. You approve every change.']] }],
    [Letter, { h: 'Dear broker, what is on your list?', lead: 'Send us the three things you would change first in your market workspace. We will tell you honestly which ones are quick.', actions: [['/contact', 'Send your list']], img: 'coffee-desk' }],
  ],
};

export const mt5Service = {
  route: '/services/mt5-service', slug: 'mt5-service', start: 'dark',
  colours: ['#0b1730', '#eef3fc', '#8fc1ff', '#ffd166', '#b6f2d8', '#d3c4ff'],
  sections: [
    [Poster, { h: 'MT5, in steady hands', lead: 'Help with setting up, running and changing MetaTrader 5, from the first account group to an ordinary Tuesday.', actions: [['/contact', 'Talk about MT5'], ['/platforms/mt5', 'See the platform']], img: 'server-aisle', alt: 'Two people walking through a blue-lit server room' }],
    [Mt5.Branches, { h: 'Setup that starts with your clients.', lead: 'Groups, symbols and permissions make more sense when we first know who will trade and how.', img: 'interview', alt: 'Two colleagues talking at a table', items: [['Groups', 'One for each kind of client.'], ['Symbols', 'Clear names, sensible sessions.'], ['Roles', 'Access that fits the job.']] }],
    [Numerals, { h: 'Moving to MT5, without the panic.', items: [['List', 'Accounts, groups and add-ons you use today.'], ['Match', 'Decide what each one becomes.'], ['Rehearse', 'Move test accounts and compare.'], ['Switch', 'Choose a quiet hour and stay close.']] }],
    [Mt5.Swing, { h: 'The quiet work behind a busy platform.', imgs: ['circuit', 'laptop-group', 'code-red'], items: [['Health checks', 'Looking before anyone complains.'], ['Session changes', 'Holidays and hours, set in advance.'], ['Add-ons', 'Checked before they meet live clients.']] }],
    [Mt5.Honeycomb, { h: 'One team around your server.', img: 'server-wires', alt: 'Neat rows of network cables', items: [['Dealers', 'Know what changed today.'], ['Support', 'Can explain an order.'], ['Risk', 'Sees the settings that matter.'], ['Finance', 'Balances that agree.'], ['Clients', 'Hear the news early.'], ['Aynzenix', 'Keeps it together.']] }],
    [Mt5.Switches, { h: 'Before we change anything.', lead: 'A live trading platform deserves good manners.', items: [['We write it down', 'What, why and how to undo it.'], ['We test it', 'On demo, with your settings.'], ['You say yes', 'A named person approves.'], ['We pick the hour', 'Away from busy sessions.']] }],
    [Mt5.DayBar, { h: 'Your server’s day, drawn to scale.', lead: 'An example. The quiet hours are where changes belong.', bands: [['Quiet', 'Updates and checks.', 4], ['Asia', 'Prices wake up.', 5], ['Europe', 'The first busy part.', 6], ['Overlap', 'Hands off the settings.', 4], ['Late', 'Reports and tidying.', 5]] }],
    [Mt5.Inline, { h: 'Ordinary days are the goal.', img: 'towers-up', items: [['Fewer surprises', 'Changes follow a calendar.'], ['Shorter calls', 'Notes are ready when you ask.'], ['Better sleep', 'Someone else is watching too.']] }],
    [Mt5.AskBeside, { h: 'Three things brokers ask first.', img: 'talk-room', alt: 'People talking around a table', items: [['Do you sell the MT5 licence?', 'Licences come from MetaQuotes. We help you prepare for one and work with the setup you have.'], ['Can you work with our current server?', 'Tell us how it is hosted and who manages it, and we will say what we can take on.'], ['Who presses the button?', 'You decide. Some teams want us to make the change, others want us beside them while they do it.']] }],
    [Mt5.Tilt, { h: 'Bring us your MT5 question.', lead: 'New licence, old setup or something in between: tell us where you stand today.', actions: [['/contact', 'Ask your question'], ['/platforms/mt5', 'About MT5']], img: 'grey-towers' }],
  ],
};

export const ctraderService = {
  route: '/services/ctrader-service', slug: 'ctrader-service', start: 'light',
  colours: ['#1f0f18', '#fdf1f3', '#ff9eb0', '#ffc97a', '#c9b8ff', '#a8e6e0'],
  sections: [
    [Tabs, { h: ['cTrader service', 'for brokers who', 'like it clear.'], lead: 'We help you prepare, brand and run cTrader, and explain every setting along the way.', actions: [['/contact', 'Discuss cTrader'], ['/platforms/ctrader', 'See the platform']], img: 'amber-towers', alt: 'Glass towers glowing amber, seen from below' }],
    [Ct.Swell, { h: 'Where we can step in.', lead: 'Pick a single task, or hand us the whole list.', words: ['Launch', 'Branding', 'Accounts', 'Symbols', 'Training', 'Care'], imgs: ['tap-phone', 'busy-table'] }],
    [Prints, { h: 'A week with your cTrader team.', lead: 'An example of how the work can be spread.', items: [['Plan', 'Choose what matters this week.', 'notebook-desk'], ['Build', 'Prepare it on a test setup.', 'code-desk'], ['Review', 'Go through it together.', 'meeting-table'], ['Release', 'Publish, then listen.', 'cafe-laugh']] }],
    [Ct.Ladder, { h: 'Nothing sits in a black box.', lead: 'We hand over each part with a short, readable note.', items: [['The look', 'Name, colours and icons.'], ['The offer', 'Symbols, accounts and conditions.'], ['The access', 'Who can change each setting.'], ['The links', 'How it speaks to your other tools.']] }],
    [Ct.Pairs, { h: 'Help that fits how traders use it.', imgs: ['phone-laptop', 'typing', 'phone-code', 'window-desk'], items: [['For manual traders', 'A tidy first screen.'], ['For cBot builders', 'Clear limits and test accounts.'], ['For copy traders', 'Plain words about risk.']] }],
    [Ct.Code, { h: 'Three promises we make on day one.', lead: 'They sound small. They save weeks.', items: [['One owner', 'You always know who is holding your request.'], ['One record', 'Decisions are kept where both teams can read them.'], ['One language', 'We explain things the way your clients would ask.']] }],
    [Ct.Doors, { h: 'From empty screen to first trade.', items: [['Welcome', 'Your brand is the first thing clients see.', 'bright-lounge'], ['Sign in', 'One account across devices.', 'shared-laptop'], ['Find', 'Symbols where they expect them.', 'code-red'], ['Trade', 'Costs shown first.', 'tap-phone']] }],
    [Ct.BeforeAfter, { h: 'What changes in the first month.', labels: ['Often how it starts', 'What we aim for'], rows: [['A list of 300 symbols', 'A short list clients understand'], ['One person knows the settings', 'Notes both teams can read'], ['Changes made in a hurry', 'Changes tried on a test setup'], ['“Ask the vendor”', 'One name to ask']] }],
    [Ct.Bubbles, { h: 'Overheard on cTrader calls.', items: [['Can clients bring their own cBots?', 'That is your choice. We help you set the rules and explain them.'], ['Will it carry our name?', 'cTrader has options for broker branding. We prepare the artwork and check each screen.'], ['We already launched. Is it too late?', 'Not at all. Much of the work is tidying what is already live.']] }],
    [Ct.Wedge, { h: ['Clear', 'start'], lead: 'Tell us what your cTrader clients ask for most. We will begin there.', actions: [['/contact', 'Start the conversation'], ['/platforms/ctrader', 'About cTrader']], img: 'wing' }],
  ],
};

export const oneZero = {
  route: '/services/onezero-service', slug: 'onezero', start: 'dark',
  colours: ['#14142b', '#f3f2fb', '#b9a8ff', '#8ee3f5', '#ffd27d', '#f7b1dc'],
  sections: [
    [Zero.Moon, { h: 'Liquidity should feel like the tide.', lead: 'We help brokers plan, connect and care for a OneZero setup, so prices arrive and orders leave without drama.', actions: [['/contact', 'Talk about OneZero'], ['#onezero-2', 'How it fits']], img: 'open-sea', alt: 'A green sea under a pink evening sky' }],
    [Zero.Pipe, { h: 'Where OneZero sits.', lead: 'Between the people who trade and the firms that price.', items: [['Trading platform', 'Where a client presses buy or sell.'], ['OneZero', 'Gathers prices and routes orders.'], ['Your rules', 'What goes where, and why.'], ['Liquidity providers', 'Banks and firms that quote.']] }],
    [Zero.Fan, { h: 'Three talks before the first cable.', items: [['Who trades?', 'Size, timing and habits shape everything after.', 'london-river'], ['Who prices?', 'Providers are chosen for fit, not for fame.', 'boardroom'], ['Who decides?', 'One person owns each routing rule.', 'talking-hands']] }],
    [Zero.Dial, { h: 'The people a price passes through.', img: 'orbit-earth', alt: 'Clouds over the ocean seen from orbit', items: [['Providers', 'Send their quotes.'], ['Pricing', 'Chooses what to show.'], ['Clients', 'See one clear price.'], ['Orders', 'Travel back the same way.'], ['Risk', 'Watches the balance.'], ['Reports', 'Remember what happened.']] }],
    [Zero.Quadrants, { h: 'Our part of the work.', items: [['Plan', 'A drawing of your flow that everyone can read.', 'planning-desk'], ['Connect', 'Platform, providers and test sessions.', 'cables'], ['Tune', 'Rules adjusted with your dealers.', 'pair-work'], ['Care', 'Checks after launch.', 'server-aisle']] }],
    [Zero.Blueprint, { h: 'Rules your dealers can read.', lead: 'A routing rule nobody understands is a risk of its own. We write each one in plain language next to the technical version.', img: 'signing', alt: 'A hand writing notes on paper', items: [['Named', 'Every rule says what it does.'], ['Dated', 'You can see when it changed.'], ['Owned', 'Someone answers for it.']] }],
    [Zero.Labels, { h: 'Things worth asking a provider.', lead: 'We help you prepare the questions and compare the answers side by side.', words: ['Hours', 'Symbols', 'Minimums', 'Rejects', 'Support', 'Costs'], imgs: ['shoreline', 'towers-up'] }],
    [Zero.Owners, { h: 'One job, one owner.', lead: 'An example split. We write yours down together before the work begins.', people: ['You', 'Aynzenix', 'Provider'], jobs: [['Choose the providers', 0], ['Prepare the setup', 1], ['Quote the prices', 2], ['Approve each rule', 0], ['Check after launch', 1]] }],
    [Zero.Ripples, { h: 'Start small. Let it spread.', items: [['One symbol', 'Route a single market and watch it for a few days.'], ['One group', 'Add the clients who trade it most.'], ['Everyone', 'Widen when the reports look the way you expect.']] }],
    [Zero.Sunset, { h: 'Let’s look at your flow together.', lead: 'Describe your platform, your providers and what bothers you today. That is enough for a first talk.', actions: [['/contact', 'Describe your setup'], ['/turnkey/liquidity-provider', 'Liquidity solutions']], img: 'shoreline' }],
  ],
};

export const primeXm = {
  route: '/services/primexm-x-core-service', slug: 'primexm', start: 'light',
  colours: ['#161a12', '#f5f6ec', '#d4ec5c', '#9ed9b0', '#ffbf80', '#bcd0ff'],
  sections: [
    [Corner, { h: 'PrimeXM X-Core, without the knots.', lead: 'We help you prepare, connect and keep an X-Core setup that your own team can follow.', actions: [['/contact', 'Talk about X-Core'], ['#primexm-2', 'See the service']], img: 'cables', alt: 'Blue and white network cables in a rack' }],
    [Mosaic, { h: 'One core, many moving parts.', imgs: ['teal-circuit', 'server-wires'], items: [['Feeds', 'Which price comes first, and what happens if it stops.'], ['Bridges', 'How your platform and X-Core speak.'], ['Limits', 'Where an order should pause.']] }],
    [Corners, { h: 'What we help you settle.', lead: 'Decisions first, buttons second.', items: [['Price sources', 'Who quotes each symbol, with a backup in mind.'], ['Order paths', 'Which orders go where, in words your team agrees on.'], ['Alerts', 'Who hears about a problem, and how fast.']] }],
    [Xm.Trackside, { h: 'Speed matters. Knowing why matters more.', img: 'freight-train', items: [['Seen', 'You can follow an order from start to finish.'], ['Explained', 'A slow moment has a reason.'], ['Repeated', 'What works is kept as a pattern.']] }],
    [Xm.Lap, { h: 'A careful way in.', items: [['Sketch', 'Draw the current flow, warts and all.'], ['Prepare', 'Set up symbols, sources and rules.'], ['Trial', 'Send test orders and read the logs.'], ['Open', 'Start small, then widen.']] }],
    [Xm.Rack, { h: 'For the people who keep it running.', imgs: ['pair-work', 'code-red', 'laptop-group', 'server-aisle'], items: [['Dealing', 'A view of what is live now.'], ['Technology', 'Notes, versions and a way back.'], ['Management', 'Short updates in plain words.']] }],
    [Xm.Warnings, { h: 'Signs your setup needs care.', lead: 'If two of these sound familiar, it is worth a conversation.', items: [['Only one person knows it', 'And they are on holiday.'], ['Old rules stay', 'Nobody dares to remove them.'], ['Alerts are ignored', 'There are simply too many.'], ['Changes happen live', 'Because there is no test setup.']] }],
    [Xm.Weeks, { h: 'Six weeks, drawn on one page.', lead: 'An example plan. Yours depends on how many sources and platforms you connect.', bars: [['Draw the flow', 1, 2], ['Set up sources', 2, 2], ['Write the rules', 3, 2], ['Test orders', 4, 2], ['Open slowly', 5, 2]] }],
    [Xm.Fold, { h: 'Fair questions.', items: [['Do you replace PrimeXM?', 'No. X-Core is their product. We help you plan and look after your setup.'], ['Can our own team take over?', 'That is the aim. You get notes, a clear map and time to practise.'], ['What if something breaks at night?', 'We agree on alerts and contacts before launch, so nobody has to guess.'], ['Can we keep our providers?', 'Usually the first step is simply to map the ones you have.']] }],
    [Xm.Postcard, { h: 'Untangle it with us.', lead: 'Tell us what your X-Core setup looks like today and where it slows you down. We will suggest a sensible first step.', actions: [['/contact', 'Describe your setup']], img: 'circuit' }],
  ],
};

export const about = {
  route: '/company/about-us', slug: 'about', start: 'dark', serif: true,
  colours: ['#2a1710', '#fff6ec', '#ffb56b', '#ffd9a0', '#b8dcc4', '#f4b8a8'],
  sections: [
    [Us.Windows, { h: ['People', 'first, then', 'platforms.'], lead: 'Aynzenix makes technology for brokers. We care about how it works, and just as much about who has to use it.', actions: [['/contact', 'Meet us'], ['#about-2', 'What we do']], imgs: ['open-office', 'high-five', 'bright-lounge'] }],
    [Lenses, { h: 'What we do all day.', items: [['We listen', 'A brokerage is a set of people with habits. We learn those first.', 'talking-hands'], ['We build', 'Platforms, back offices and the links between them.', 'code-desk'], ['We stay', 'Launch day is the middle of the story.', 'cafe-laugh']] }],
    [Statement, { h: 'We make difficult things feel calm.', img: 'cloud-valley', items: [['Less to learn', 'Screens that explain themselves.'], ['Less to fear', 'Changes that can be undone.'], ['Less to chase', 'Answers that come with the work.']] }],
    [Us.Folders, { h: 'Four things we believe.', lead: 'They help us decide when the plan runs out.', items: [['Clear beats clever', 'If it needs a manual, we try again.'], ['Small steps win', 'We would rather ship one good thing.'], ['Say it early', 'Bad news is cheaper on Monday.'], ['Leave it tidy', 'The next person is often us.']] }],
    [Us.Facade, { h: 'Who we work with.', items: [['Forex brokers', 'New firms and established ones.', 'london-river'], ['Crypto businesses', 'Brokers and exchanges.', 'teal-circuit'], ['Liquidity teams', 'Pricing and connection.', 'open-sea'], ['Managers', 'PAMM and MAM.', 'boardroom']] }],
    [Us.Highlighter, { h: 'What working with us is like.', lead: 'No secret method. Just a few things we do every time.', items: [['We draw it first', 'You see the plan before you pay for the work.'], ['We show progress', 'Regular looks at the real thing, not slides about it.'], ['We hand it over', 'Your team can run it without calling us.']] }],
    [Us.Beads, { h: 'A workplace that likes questions.', imgs: ['sticky-notes', 'window-meeting'], items: [['Ask why', 'It is the fastest route to a better idea.'], ['Share early', 'Rough work gets the best advice.'], ['Give credit', 'Good ideas have names.']] }],
    [Us.Chain, { h: 'How a project becomes a friendship.', lead: 'The order rarely changes, whatever the size of the broker.', links: [['A question', 'Yours.', 'cafe-laugh'], ['A drawing', 'Ours.', 'planning-desk'], ['A first version', 'Together.', 'pair-work'], ['A long run', 'Still together.', 'loft-team']] }],
    [Us.Wall, { h: 'Scenes from a working week.', imgs: ['laptop-group', 'open-office', 'fountain-pen', 'window-desk', 'interview', 'code-red', 'talk-room', 'coffee-desk', 'typing'], note: 'Pictures that show the way we like to work: close together, with the laptops half open.' }],
    [Cutword, { h: ['Hello', 'there'], lead: 'You know a little about us now. We would like to hear about you.', actions: [['/contact', 'Say hello'], ['/company/careers', 'Work with us']], img: 'forest-light' }],
  ],
};

export const careers = {
  route: '/company/careers', slug: 'careers', start: 'light',
  colours: ['#1b1240', '#f6f1ff', '#ffcf4a', '#ff9fc0', '#9fe8c8', '#a9b8ff'],
  sections: [
    [Join.Collage, { h: 'Do work you can point at.', lead: 'We make tools that brokers use every day. If you like making useful things with kind people, read on.', actions: [['/contact', 'Introduce yourself'], ['#careers-2', 'How we work']], imgs: ['high-five', 'planning-desk', 'pair-work', 'cafe-laugh'] }],
    [Stamps, { h: 'What you can expect from us.', lead: 'We try to be the team we would want to join.', items: [['Real work', 'Your first week ends with something finished.'], ['Honest notes', 'Feedback that is specific and kind.'], ['Quiet hours', 'Time to think, not only to meet.'], ['A say', 'Good ideas can come from anyone.']] }],
    [Join.Sum, { h: 'And what we hope for in you.', imgs: ['study-group', 'notebook-desk', 'code-desk', 'gallery-talk'], items: [['Curious', 'You ask one more question.'], ['Careful', 'You check before you ship.'], ['Kind', 'You make the room easier.']] }],
    [Join.Passes, { h: 'Different desks, one team.', lead: 'We are always glad to meet people from these fields.', items: [['Design', 'Make complex screens feel simple.', 'busy-table'], ['Engineering', 'Build things that keep working.', 'pair-work'], ['Support', 'Turn a problem into relief.', 'phone-laptop'], ['Sales', 'Match people with the right tool.', 'interview']] }],
    [Pills, { h: 'Skills we notice.', lead: 'Nobody has all of them. We don’t either.', words: ['Clear writing', 'Patience', 'Code', 'Drawing', 'Listening', 'Markets'], imgs: ['fountain-pen', 'hands-together'] }],
    [Join.Fork, { h: 'Room to grow sideways.', lead: 'Some people go deep. Some change direction. Tell us what you want to learn next and we will look for work that needs it.', img: 'red-peak', alt: 'A mountain peak lit red by the morning sun', items: [['Learn', 'Sit with another team.'], ['Lead', 'Own a small thing fully.'], ['Teach', 'Show others how.']] }],
    [Join.Diary, { h: 'How we get to know you.', items: [['Hello', 'A few lines about you and your work.'], ['A talk', 'About what you like, not trick questions.'], ['A task', 'Small, and close to the real job.'], ['A decision', 'You hear from us either way.']] }],
    [Join.Clock, { h: 'An ordinary Tuesday.', lead: 'An example day. Yours will have its own shape.', hours: [['9:00', 'A short hello. Who needs a hand?'], ['10:00', 'Quiet work, notifications off.'], ['13:00', 'Lunch, away from the desk.'], ['14:00', 'Show something half finished.'], ['17:00', 'Write a note for tomorrow, then go home.']] }],
    [Join.Reassure, { h: 'If you are not sure about applying', items: [['“I have never worked in trading.”', 'Many skills travel well. We can explain the markets if you can explain your craft.'], ['“My path is not straight.”', 'Tell us about the turns. They are usually the interesting part.'], ['“I only match some of it.”', 'Write to us about the part you do match.'], ['“I need flexible hours.”', 'Say so in your first message, and we will talk about what is possible.']] }],
    [Ticket, { h: 'Your seat could be here.', lead: 'We do not keep a list of openings on this page. Tell us what you do well and what you would like to do next.', actions: [['/contact', 'Introduce yourself'], ['/company/about-us', 'About Aynzenix']], img: 'bright-lounge' }],
  ],
};

export const blogs = {
  route: '/company/blogs', slug: 'blogs', start: 'dark', serif: true,
  colours: ['#1b1d24', '#eff1f4', '#ffe45c', '#ffa58a', '#a8d4ff', '#c8e6a0'],
  sections: [
    [Arc, { h: 'Short reads for busy brokers.', lead: 'Plain explanations of the ideas behind trading technology. A minute each, no sign-up.', actions: [['#blogs-2', 'Pick a topic'], ['/contact', 'Suggest a topic']], img: 'newspapers', alt: 'A stack of folded newspapers' }],
    [Read.Contents, { h: 'Take one from the shelf.', lead: 'Five short reads further down this page, and one space for yours.', items: [['The spread', '#blogs-3'], ['Order types', '#blogs-4'], ['PAMM or MAM', '#blogs-5'], ['Going live', '#blogs-6'], ['Copy trading', '#blogs-7'], ['Your topic', '/contact']] }],
    [Feature, { h: 'What a spread really is.', lead: 'A market has two prices: one to buy and one to sell. The gap between them is the spread. It is a cost a trader pays without seeing a fee, which is why it deserves a clear explanation.', img: 'shoreline', alt: 'The line where a wave meets the sand', items: [['It moves', 'Often wider around news or in quiet hours.'], ['It differs', 'Each instrument has its own.'], ['It adds up', 'Most for people who trade often.']] }],
    [Read.OrderChart, { h: 'Four orders, in plain words.', items: [['Market', 'Trade now, at the best price available. The final price can differ a little.', 'canyon-road'], ['Limit', 'Trade at this price or better.', 'footbridge'], ['Stop', 'Act once a price is reached.', 'misty-hills'], ['Stop limit', 'A stop that places a limit order.', 'van-road']] }],
    [Read.Jars, { h: 'PAMM or MAM? Look at the account.', imgs: ['boardroom', 'planning-desk'], items: [['PAMM', 'Investors join one pool. Results are shared by percentage.'], ['MAM', 'Each investor keeps a separate account that follows the manager.'], ['In common', 'One manager, many investors, and rules agreed before the start.']] }],
    [Read.Receipt, { h: 'Before a platform goes live.', lead: 'Four checks that are easy to forget in a busy launch week.', items: [['Read it aloud', 'Every message a client will see.'], ['Lose a password', 'Then try to get back in.'], ['Try a slow phone', 'On an ordinary connection.'], ['Ask a stranger', 'Can they place a demo trade alone?']] }],
    [Read.SameLoss, { h: 'Copying a trader also copies the risk.', img: 'stargazer', items: [['Size it yourself', 'A copied trade should fit your own account.'], ['Look at bad weeks', 'They say more than the best one.'], ['Know how to stop', 'Find that button first.']] }],
    [Read.Dictionary, { h: 'Six words, no fog.', words: [['Pip', 'noun', 'A small, standard step in a currency price.'], ['Lot', 'noun', 'The unit that says how big a trade is.'], ['Margin', 'noun', 'Money set aside to keep a trade open.'], ['Slippage', 'noun', 'The gap between the price you expected and the one you got.'], ['Hedge', 'verb', 'To open a trade that offsets the risk of another.'], ['Liquidity', 'noun', 'How easily something can be traded without moving its price.']] }],
    [Read.Worked, { h: 'Leverage, on the back of an envelope.', lead: 'An example with round numbers and leverage of 1:50.', steps: [['', '10,000', 'The size of the trade'], ['÷', '50', 'The leverage'], ['=', '200', 'The margin set aside']], note: 'A price move of 1% changes the result by 100, which is half of that margin. Leverage makes gains and losses larger in the same way.' }],
    [Read.YourTurn, { h: 'What should we explain next?', lead: 'If a client keeps asking you the same question, it is probably a good topic. Send it to us. These reads are general information, not investment advice.', actions: [['/contact', 'Send a question']], img: 'library-lamps' }],
  ],
};

export const partnership = {
  route: '/company/partnership', slug: 'partnership', start: 'dark',
  colours: ['#08282b', '#e9f7f6', '#6fe0d8', '#ffc06a', '#ffd8e0', '#c3ccff'],
  sections: [
    [Pair.Meeting, { h: 'Some roads are better shared.', lead: 'You know people who need trading technology. We know how to build it. Let’s meet halfway.', actions: [['/contact', 'Talk partnership'], ['#partnership-2', 'See how it works']], imgs: ['footbridge', 'canyon-road'] }],
    [Pair.Overlap, { h: 'A partner, not a logo on a wall.', lead: 'Good partnerships are small and specific. We start with one client or one idea and see how we work together.', img: 'handshake', alt: 'Two people shaking hands', items: [['Shared aim', 'We agree what success means.'], ['Clear roles', 'Clients know whom to ask.'], ['Open notes', 'No surprises for either side.']] }],
    [Pair.Ajar, { h: 'Three ways to work together.', items: [['Introduce', 'Bring us together with a broker who needs help.', 'cafe-laugh'], ['Integrate', 'Connect your product with ours.', 'phone-code'], ['Deliver', 'Work with us on a client project.', 'loft-team']] }],
    [Pair.Footpath, { h: 'From first coffee to first client.', items: [['Meet', 'Tell us who you serve.'], ['Fit', 'See where our work overlaps.'], ['Agree', 'Put roles and terms in writing.'], ['Begin', 'Start with one real project.']] }],
    [Hub, { h: 'Who fits around the table.', img: 'hands-together', alt: 'Many hands placed together', items: [['Consultants', 'Who guide new brokers.'], ['Payment firms', 'Who move money safely.'], ['Liquidity firms', 'Who quote prices.'], ['Educators', 'Who teach traders.'], ['Software makers', 'With a tool to connect.'], ['Agencies', 'Who bring brands to life.']] }],
    [Pair.Agreement, { h: 'What you can count on.', img: 'signing', items: [['A real contact', 'Someone who knows your name and your clients.'], ['Useful material', 'Simple explanations you can pass on.'], ['Respect', 'Your client relationship stays yours.']] }],
    [Pair.Jigsaw, { h: 'What makes it work.', lead: 'We have learned to talk about these early.', items: [['Trust', 'Say what you can do, and what you cannot.'], ['Pace', 'Agree on a rhythm that suits both teams.'], ['Care', 'Treat every shared client as your own.']] }],
    [Pair.Halves, { h: 'Who brings what.', sides: [['You', ['Clients who trust you', 'Knowledge of your market', 'An honest first brief']], ['We', ['Trading technology', 'People who build and explain it', 'Care after launch']]] }],
    [Pair.Interview, { h: 'Before you ask.', img: 'interview', alt: 'Two colleagues talking at a table', items: [['Do we have to be a big company?', 'No. One good introduction is a fine start.'], ['How are partners paid?', 'It depends on how we work together. We agree on it in writing before the first client.'], ['Can we stay in the background?', 'Yes. Some partners introduce us and step back, others stay in every call.']] }],
    [Wave, { h: 'Shall we cross together?', lead: 'Write a few lines about your company and the people you serve. We will suggest where to begin.', actions: [['/contact', 'Start a partnership'], ['/company/about-us', 'About Aynzenix']], img: 'golden-gate' }],
  ],
};

export const documentation = {
  route: '/documentation', slug: 'docs', start: 'dark', serif: true,
  colours: ['#0e2233', '#edf4f9', '#7cc8ff', '#ffd98a', '#b7f0c0', '#ffb9a3'],
  sections: [
    [Placard, { h: 'Find your way around Aynzenix.', lead: 'What each product is for, how they fit together and where to start. Written for people, not only for engineers.', actions: [['#docs-2', 'Open the shelf'], ['/contact', 'Ask for more detail']], img: 'round-library', alt: 'Curved shelves of a large round library' }],
    [Shelf, { h: 'Start with a product.', lead: 'Pick a spine to open its page.', items: [['AynX Trader', '/products/aynx-trader'], ['AynX Core', '/products/aynx-core'], ['AynX Copy', '/products/aynx-copy'], ['AynX Connect', '/products/aynx-connect'], ['PAMM', '/products/pamm'], ['MAM', '/products/mam']] }],
    [Layers, { h: 'How the pieces fit.', lead: 'From what a client touches, down to where prices come from.', items: [['AynX Trader', 'The screen where clients trade.'], ['Copy, PAMM and MAM', 'Ways to follow or be managed.'], ['AynX Core', 'Clients, accounts and daily work.'], ['AynX Connect', 'Links to platforms and partners.']] }],
    [Guide.Signpost, { h: 'Read by role.', items: [['Owner', 'Begin with the turnkey pages: what you need, and in what order.', 'glass-museum'], ['Operations', 'Go to AynX Core.', 'planning-desk'], ['Dealer', 'See liquidity.', 'code-red'], ['Engineer', 'Try Connect.', 'code-desk']] }],
    [Guide.StudyCards, { h: 'Words you will meet.', lead: 'Four terms that appear on almost every page.', items: [['Account group', 'Clients who share the same conditions.'], ['Symbol', 'The short name of something you can trade.'], ['Demo account', 'Practice with money that is not real.'], ['Back office', 'Where the team looks after clients.']] }],
    [Guide.Cascade, { h: 'Your first setup, in order.', items: [['Decide', 'Who are your clients and what will they trade?'], ['Choose', 'A platform and the products around it.'], ['Connect', 'Payments, checks and liquidity.'], ['Practise', 'Run a full day on demo.']] }],
    [Guide.Snake, { h: 'Follow a client through the system.', img: 'phone-laptop', alt: 'A person using a phone beside a laptop', items: [['Signs up', 'In your branded portal.'], ['Is checked', 'Documents are reviewed.'], ['Adds funds', 'Through your payment firm.'], ['Trades', 'On the platform you chose.'], ['Asks', 'And support sees the history.'], ['Returns', 'Because it all made sense.']] }],
    [Guide.Matrix, { h: 'What to read first.', lead: 'Find your business along the top, then follow the column down.', columns: ['New broker', 'Growing broker', 'Fund manager'], rows: [['AynX Trader', '/products/aynx-trader', [2, 1, 0]], ['AynX Core', '/products/aynx-core', [2, 2, 0]], ['AynX Connect', '/products/aynx-connect', [1, 2, 1]], ['PAMM', '/products/pamm', [0, 1, 2]], ['MAM', '/products/mam', [0, 1, 2]]] }],
    [Guide.Finder, { h: 'Looking for something specific?', query: 'how do I', items: [['How do I start a brokerage?', 'Read the Forex Broker page, then make a list of questions.', '/turnkey/forex-broker'], ['How do I compare PAMM and MAM?', 'The MAM page shows both side by side.', '/products/mam'], ['How do I link my own CRM?', 'AynX Connect explains what can talk to what.', '/products/aynx-connect'], ['How do I reach a person?', 'Write to us. A few lines are enough.', '/contact']] }],
    [Guide.OpenBook, { h: 'Need the deeper version?', lead: 'Technical details depend on your setup, so we share them in conversation. Tell us which product you are working with.', actions: [['/contact', 'Ask for details'], ['/products/aynx-connect', 'About AynX Connect']], img: 'library-wall' }],
  ],
};
