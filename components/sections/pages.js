import { contactActions } from './contact-details';
import { Arc, Checker, Columns, Corner, Corners, Cutword, Diagonal, Feature, Hub, Layers, Lenses, Letter, Mosaic, Numerals, Pills, Placard, Poster, Prints, Shelf, Stamps, Statement, Tabs, Ticket, Wave } from './kit';

export const connect = {
  route: '/products/aynx-connect', slug: 'connect', start: 'dark',
  colours: ['#0b1f2a', '#eef6f4', '#7fe3d0', '#ffd166', '#c7b8ff', '#ffb4a2'],
  sections: [
    [Diagonal, { h: 'The bridge between your systems.', lead: 'AynX Connect links your trading platform, back office and partner tools, so your team works in one flow instead of five windows.', actions: [['/contact', 'Plan a connection'], ['#connect-2', 'See what connects']], img: 'golden-gate', alt: 'A long red suspension bridge over blue water', at: 'object-[70%_50%]' }],
    [Hub, { h: 'Everything meets in the middle.', img: 'night-earth', alt: 'City lights on Earth at night', items: [['Trading platforms', 'Accounts, groups and trades.'], ['CRM', 'Clients and their history.'], ['Payments', 'Deposits and withdrawals.'], ['Liquidity', 'Prices and execution.'], ['Identity checks', 'Documents and approval.'], ['Partners', 'Referrals and rewards.']] }],
    [Layers, { h: 'Four layers, one clear path.', lead: 'Each layer has one job. That makes a connection easier to understand, and easier to fix.', items: [['Your apps', 'What clients and staff see.'], ['Shared rules', 'Who may do what, and when.'], ['AynX Connect', 'Carries messages between systems.'], ['Your sources', 'Platforms, providers and records.']] }],
    [Checker, { h: 'Small gaps cost the most time.', imgs: ['typing', 'signing', 'shared-laptop', 'phone-code'], items: [['No double entry', 'A client added once is known everywhere.'], ['No guessing', 'Status travels with the request.'], ['No loose ends', 'A failed step is seen and tried again.']] }],
    [Statement, { h: 'Keep the tools you already like.', img: 'open-office', items: [['Start from today', 'We map what you use before we add anything.'], ['Change one piece', 'Swap a provider without rebuilding the rest.'], ['Stay in charge', 'Your data stays in systems you choose.']] }],
    [Numerals, { h: 'How a connection comes to life.', items: [['Map', 'List the systems, the people and the data.'], ['Agree', 'Write down who sends what, and when.'], ['Connect', 'Build it and try it with test accounts.'], ['Watch', 'Go live, then follow the first days closely.']] }],
    [Pills, { h: 'Made for the busy parts of the day.', lead: 'The moments your team repeats most are the first ones worth connecting.', words: ['Sign-up', 'Funding', 'New account', 'Password', 'Report', 'Payout'], imgs: ['tap-phone', 'laptop-group'] }],
    [Prints, { h: 'What it feels like, desk by desk.', lead: 'The same connection helps each team in its own way.', items: [['Support', 'Answers without switching screens.', 'interview'], ['Finance', 'Requests arrive complete.', 'planning-desk'], ['Sales', 'New clients are ready sooner.', 'cafe-laugh'], ['Technology', 'Fewer one-off scripts.', 'code-desk']] }],
    [Wave, { h: 'Tell us what should talk to what.', lead: 'Bring a list of your systems, even a rough one. We will draw the first map together.', actions: [['/contact', 'Start the map'], ['/products/aynx-core', 'See AynX Core']], img: 'station' }],
  ],
};

export const marketService = {
  route: '/services/aynx-market-service', slug: 'market-service', start: 'light',
  colours: ['#0f2a26', '#f3f7ef', '#b7f06a', '#8fe0d2', '#ffe08a', '#f3b7d0'],
  sections: [
    [Arc, { h: 'AynX Market, looked after.', lead: 'You choose the markets and meet the clients. We help set up the workspace and keep it in good shape.', actions: [['/contact', 'Ask about the service'], ['/platforms/aynx-market', 'See AynX Market']], img: 'beach-dawn', alt: 'Soft morning light on a quiet beach' }],
    [Corners, { h: 'Three kinds of help.', lead: 'Take one, or let them work together.', items: [['Set up', 'Markets, watchlists and branding arranged around your clients.'], ['Look after', 'Regular checks, updates and small fixes.'], ['Improve', 'New ideas, tried in small steps.']] }],
    [Columns, { h: 'What we take off your plate.', items: [['Market lists', 'Instruments named and grouped so that clients find them.', 'lake-city'], ['Branding', 'Your colours, words and logo.', 'notebook-desk'], ['Access', 'The right view for each role.', 'glass-office'], ['Updates', 'Planned, then explained.', 'typing']] }],
    [Stamps, { h: 'Good service is easy to recognise.', lead: 'These four habits shape how we work with your team.', items: [['Plain answers', 'No jargon where a simple word will do.'], ['One thread', 'Each request stays in one place until it is done.'], ['Fair warning', 'You hear about a change before your clients do.'], ['Clean notes', 'What we changed, and why, is written down.']] }],
    [Lenses, { h: 'Around one workspace, three views.', items: [['Your clients', 'A calm place to follow their markets.', 'phone-laptop'], ['Your team', 'Settings they understand and can explain.', 'window-meeting'], ['Our side', 'People who know how it was set up.', 'pair-work']] }],
    [Layers, { h: 'From a question to a better workspace.', lead: 'Every request passes through the same four steps.', items: [['You ask', 'A question, a problem or an idea.'], ['We look', 'The cause first, then the cure.'], ['We try it', 'Away from live clients.'], ['You approve', 'Nothing goes live without your yes.']] }],
    [Feature, { h: 'Your team learns it too.', lead: 'A workspace is only as good as the people who can explain it. We walk your team through it in their own words.', img: 'sticky-notes', alt: 'A team arranging coloured notes on a wall', items: [['For support', 'Common questions and short answers.'], ['For sales', 'What to show first.'], ['For managers', 'What to check each week.']] }],
    [Letter, { h: 'Dear broker, what is on your list?', lead: 'Send us the three things you would change first in your market workspace. We will tell you honestly which ones are quick.', actions: [['/contact', 'Send your list']], img: 'coffee-desk' }],
  ],
};

export const mt5Service = {
  route: '/services/mt5-service', slug: 'mt5-service', start: 'dark',
  colours: ['#0b1730', '#eef3fc', '#8fc1ff', '#ffd166', '#b6f2d8', '#d3c4ff'],
  sections: [
    [Poster, { h: 'MT5, in steady hands', lead: 'Help with setting up, running and changing MetaTrader 5, from the first account group to an ordinary Tuesday.', actions: [['/contact', 'Talk about MT5'], ['/platforms/mt5', 'See the platform']], img: 'server-aisle', alt: 'Two people walking through a blue-lit server room' }],
    [Feature, { h: 'Setup that starts with your clients.', lead: 'Groups, symbols and permissions make more sense when we first know who will trade and how.', img: 'interview', alt: 'Two colleagues talking at a table', items: [['Groups', 'One for each kind of client.'], ['Symbols', 'Clear names, sensible sessions.'], ['Roles', 'Access that fits the job.']] }],
    [Numerals, { h: 'Moving to MT5, without the panic.', items: [['List', 'Accounts, groups and add-ons you use today.'], ['Match', 'Decide what each one becomes.'], ['Rehearse', 'Move test accounts and compare.'], ['Switch', 'Choose a quiet hour and stay close.']] }],
    [Mosaic, { h: 'The quiet work behind a busy platform.', imgs: ['circuit', 'laptop-group'], items: [['Health checks', 'Looking before anyone complains.'], ['Session changes', 'Holidays and hours, set in advance.'], ['Add-ons', 'Checked before they meet live clients.']] }],
    [Hub, { h: 'One team around your server.', img: 'server-wires', alt: 'Neat rows of network cables', items: [['Dealers', 'Know what changed today.'], ['Support', 'Can explain an order.'], ['Risk', 'Sees the settings that matter.'], ['Finance', 'Balances that agree.'], ['Clients', 'Hear the news early.'], ['Aynzenix', 'Keeps it together.']] }],
    [Stamps, { h: 'Before we change anything.', lead: 'A live trading platform deserves good manners.', items: [['We write it down', 'What, why and how to undo it.'], ['We test it', 'On demo, with your settings.'], ['You say yes', 'A named person approves.'], ['We pick the hour', 'Away from busy sessions.']] }],
    [Statement, { h: 'Ordinary days are the goal.', img: 'towers-up', items: [['Fewer surprises', 'Changes follow a calendar.'], ['Shorter calls', 'Notes are ready when you ask.'], ['Better sleep', 'Someone else is watching too.']] }],
    [Ticket, { h: 'Bring us your MT5 question.', lead: 'New licence, old setup or something in between: tell us where you stand today.', actions: [['/contact', 'Ask your question'], ['/platforms/mt5', 'About MT5']], img: 'grey-towers' }],
  ],
};

export const ctraderService = {
  route: '/services/ctrader-service', slug: 'ctrader-service', start: 'light',
  colours: ['#1f0f18', '#fdf1f3', '#ff9eb0', '#ffc97a', '#c9b8ff', '#a8e6e0'],
  sections: [
    [Tabs, { h: ['cTrader service', 'for brokers who', 'like it clear.'], lead: 'We help you prepare, brand and run cTrader, and explain every setting along the way.', actions: [['/contact', 'Discuss cTrader'], ['/platforms/ctrader', 'See the platform']], img: 'amber-towers', alt: 'Glass towers glowing amber, seen from below' }],
    [Pills, { h: 'Where we can step in.', lead: 'Pick a single task, or hand us the whole list.', words: ['Launch', 'Branding', 'Accounts', 'Symbols', 'Training', 'Care'], imgs: ['tap-phone', 'busy-table'] }],
    [Prints, { h: 'A week with your cTrader team.', lead: 'An example of how the work can be spread.', items: [['Plan', 'Choose what matters this week.', 'notebook-desk'], ['Build', 'Prepare it on a test setup.', 'code-desk'], ['Review', 'Go through it together.', 'meeting-table'], ['Release', 'Publish, then listen.', 'cafe-laugh']] }],
    [Layers, { h: 'Nothing sits in a black box.', lead: 'We hand over each part with a short, readable note.', items: [['The look', 'Name, colours and icons.'], ['The offer', 'Symbols, accounts and conditions.'], ['The access', 'Who can change each setting.'], ['The links', 'How it speaks to your other tools.']] }],
    [Checker, { h: 'Help that fits how traders use it.', imgs: ['phone-laptop', 'typing', 'phone-code', 'window-desk'], items: [['For manual traders', 'A tidy first screen.'], ['For cBot builders', 'Clear limits and test accounts.'], ['For copy traders', 'Plain words about risk.']] }],
    [Corners, { h: 'Three promises we make on day one.', lead: 'They sound small. They save weeks.', items: [['One owner', 'You always know who is holding your request.'], ['One record', 'Decisions are kept where both teams can read them.'], ['One language', 'We explain things the way your clients would ask.']] }],
    [Columns, { h: 'From empty screen to first trade.', items: [['Welcome', 'Your brand is the first thing clients see.', 'bright-lounge'], ['Sign in', 'One account across devices.', 'shared-laptop'], ['Find', 'Symbols where they expect them.', 'code-red'], ['Trade', 'Costs shown first.', 'tap-phone']] }],
    [Cutword, { h: ['Clear', 'start'], lead: 'Tell us what your cTrader clients ask for most. We will begin there.', actions: [['/contact', 'Start the conversation'], ['/platforms/ctrader', 'About cTrader']], img: 'wing' }],
  ],
};

export const oneZero = {
  route: '/services/onezero-service', slug: 'onezero', start: 'dark',
  colours: ['#14142b', '#f3f2fb', '#b9a8ff', '#8ee3f5', '#ffd27d', '#f7b1dc'],
  sections: [
    [Placard, { h: 'Liquidity should feel like the tide.', lead: 'We help brokers plan, connect and care for a OneZero setup, so prices arrive and orders leave without drama.', actions: [['/contact', 'Talk about OneZero'], ['#onezero-2', 'How it fits']], img: 'open-sea', alt: 'A green sea under a pink evening sky' }],
    [Layers, { h: 'Where OneZero sits.', lead: 'Between the people who trade and the firms that price.', items: [['Trading platform', 'Where a client presses buy or sell.'], ['OneZero', 'Gathers prices and routes orders.'], ['Your rules', 'What goes where, and why.'], ['Liquidity providers', 'Banks and firms that quote.']] }],
    [Lenses, { h: 'Three talks before the first cable.', items: [['Who trades?', 'Size, timing and habits shape everything after.', 'london-river'], ['Who prices?', 'Providers are chosen for fit, not for fame.', 'boardroom'], ['Who decides?', 'One person owns each routing rule.', 'talking-hands']] }],
    [Hub, { h: 'The people a price passes through.', img: 'orbit-earth', alt: 'Clouds over the ocean seen from orbit', items: [['Providers', 'Send their quotes.'], ['Pricing', 'Chooses what to show.'], ['Clients', 'See one clear price.'], ['Orders', 'Travel back the same way.'], ['Risk', 'Watches the balance.'], ['Reports', 'Remember what happened.']] }],
    [Columns, { h: 'Our part of the work.', items: [['Plan', 'A drawing of your flow that everyone can read.', 'planning-desk'], ['Connect', 'Platform, providers and test sessions.', 'cables'], ['Tune', 'Rules adjusted with your dealers.', 'pair-work'], ['Care', 'Checks after launch.', 'server-aisle']] }],
    [Feature, { h: 'Rules your dealers can read.', lead: 'A routing rule nobody understands is a risk of its own. We write each one in plain language next to the technical version.', img: 'signing', alt: 'A hand writing notes on paper', items: [['Named', 'Every rule says what it does.'], ['Dated', 'You can see when it changed.'], ['Owned', 'Someone answers for it.']] }],
    [Pills, { h: 'Things worth asking a provider.', lead: 'We help you prepare the questions and compare the answers side by side.', words: ['Hours', 'Symbols', 'Minimums', 'Rejects', 'Support', 'Costs'], imgs: ['shoreline', 'towers-up'] }],
    [Wave, { h: 'Let’s look at your flow together.', lead: 'Describe your platform, your providers and what bothers you today. That is enough for a first talk.', actions: [['/contact', 'Describe your setup'], ['/turnkey/liquidity-provider', 'Liquidity solutions']], img: 'shoreline' }],
  ],
};

export const primeXm = {
  route: '/services/primexm-x-core-service', slug: 'primexm', start: 'light',
  colours: ['#161a12', '#f5f6ec', '#d4ec5c', '#9ed9b0', '#ffbf80', '#bcd0ff'],
  sections: [
    [Corner, { h: 'PrimeXM X-Core, without the knots.', lead: 'We help you prepare, connect and keep an X-Core setup that your own team can follow.', actions: [['/contact', 'Talk about X-Core'], ['#primexm-2', 'See the service']], img: 'cables', alt: 'Blue and white network cables in a rack' }],
    [Mosaic, { h: 'One core, many moving parts.', imgs: ['teal-circuit', 'server-wires'], items: [['Feeds', 'Which price comes first, and what happens if it stops.'], ['Bridges', 'How your platform and X-Core speak.'], ['Limits', 'Where an order should pause.']] }],
    [Corners, { h: 'What we help you settle.', lead: 'Decisions first, buttons second.', items: [['Price sources', 'Who quotes each symbol, with a backup in mind.'], ['Order paths', 'Which orders go where, in words your team agrees on.'], ['Alerts', 'Who hears about a problem, and how fast.']] }],
    [Statement, { h: 'Speed matters. Knowing why matters more.', img: 'freight-train', items: [['Seen', 'You can follow an order from start to finish.'], ['Explained', 'A slow moment has a reason.'], ['Repeated', 'What works is kept as a pattern.']] }],
    [Numerals, { h: 'A careful way in.', items: [['Sketch', 'Draw the current flow, warts and all.'], ['Prepare', 'Set up symbols, sources and rules.'], ['Trial', 'Send test orders and read the logs.'], ['Open', 'Start small, then widen.']] }],
    [Checker, { h: 'For the people who keep it running.', imgs: ['pair-work', 'code-red', 'laptop-group', 'server-aisle'], items: [['Dealing', 'A view of what is live now.'], ['Technology', 'Notes, versions and a way back.'], ['Management', 'Short updates in plain words.']] }],
    [Stamps, { h: 'Signs your setup needs care.', lead: 'If two of these sound familiar, it is worth a conversation.', items: [['Only one person knows it', 'And they are on holiday.'], ['Old rules stay', 'Nobody dares to remove them.'], ['Alerts are ignored', 'There are simply too many.'], ['Changes happen live', 'Because there is no test setup.']] }],
    [Letter, { h: 'Untangle it with us.', lead: 'Tell us what your X-Core setup looks like today and where it slows you down. We will suggest a sensible first step.', actions: [['/contact', 'Describe your setup']], img: 'circuit' }],
  ],
};

export const about = {
  route: '/company/about-us', slug: 'about', start: 'dark', serif: true,
  colours: ['#2a1710', '#fff6ec', '#ffb56b', '#ffd9a0', '#b8dcc4', '#f4b8a8'],
  sections: [
    [Poster, { h: 'People first, then platforms', lead: 'Aynzenix makes technology for brokers. We care about how it works, and just as much about who has to use it.', actions: [['/contact', 'Meet us'], ['#about-2', 'What we do']], img: 'loft-team', alt: 'A team working together in a bright loft' }],
    [Lenses, { h: 'What we do all day.', items: [['We listen', 'A brokerage is a set of people with habits. We learn those first.', 'talking-hands'], ['We build', 'Platforms, back offices and the links between them.', 'code-desk'], ['We stay', 'Launch day is the middle of the story.', 'cafe-laugh']] }],
    [Statement, { h: 'We make difficult things feel calm.', img: 'cloud-valley', items: [['Less to learn', 'Screens that explain themselves.'], ['Less to fear', 'Changes that can be undone.'], ['Less to chase', 'Answers that come with the work.']] }],
    [Stamps, { h: 'Four things we believe.', lead: 'They help us decide when the plan runs out.', items: [['Clear beats clever', 'If it needs a manual, we try again.'], ['Small steps win', 'We would rather ship one good thing.'], ['Say it early', 'Bad news is cheaper on Monday.'], ['Leave it tidy', 'The next person is often us.']] }],
    [Columns, { h: 'Who we work with.', items: [['Forex brokers', 'New firms and established ones.', 'london-river'], ['Crypto businesses', 'Brokers and exchanges.', 'teal-circuit'], ['Liquidity teams', 'Pricing and connection.', 'open-sea'], ['Managers', 'PAMM and MAM.', 'boardroom']] }],
    [Corners, { h: 'What working with us is like.', lead: 'No secret method. Just a few things we do every time.', items: [['We draw it first', 'You see the plan before you pay for the work.'], ['We show progress', 'Regular looks at the real thing, not slides about it.'], ['We hand it over', 'Your team can run it without calling us.']] }],
    [Mosaic, { h: 'A workplace that likes questions.', imgs: ['sticky-notes', 'window-meeting'], items: [['Ask why', 'It is the fastest route to a better idea.'], ['Share early', 'Rough work gets the best advice.'], ['Give credit', 'Good ideas have names.']] }],
    [Cutword, { h: ['Hello', 'there'], lead: 'You know a little about us now. We would like to hear about you.', actions: [['/contact', 'Say hello'], ['/company/careers', 'Work with us']], img: 'forest-light' }],
  ],
};

export const careers = {
  route: '/company/careers', slug: 'careers', start: 'light',
  colours: ['#1b1240', '#f6f1ff', '#ffcf4a', '#ff9fc0', '#9fe8c8', '#a9b8ff'],
  sections: [
    [Tabs, { h: ['Do work', 'you can', 'point at.'], lead: 'We make tools that brokers use every day. If you like making useful things with kind people, read on.', actions: [['/contact', 'Introduce yourself'], ['#careers-2', 'How we work']], img: 'high-five', alt: 'Two colleagues sharing a high five over their laptops' }],
    [Stamps, { h: 'What you can expect from us.', lead: 'We try to be the team we would want to join.', items: [['Real work', 'Your first week ends with something finished.'], ['Honest notes', 'Feedback that is specific and kind.'], ['Quiet hours', 'Time to think, not only to meet.'], ['A say', 'Good ideas can come from anyone.']] }],
    [Checker, { h: 'And what we hope for in you.', imgs: ['study-group', 'notebook-desk', 'code-desk', 'gallery-talk'], items: [['Curious', 'You ask one more question.'], ['Careful', 'You check before you ship.'], ['Kind', 'You make the room easier.']] }],
    [Prints, { h: 'Different desks, one team.', lead: 'We are always glad to meet people from these fields.', items: [['Design', 'Make complex screens feel simple.', 'busy-table'], ['Engineering', 'Build things that keep working.', 'pair-work'], ['Support', 'Turn a problem into relief.', 'phone-laptop'], ['Sales', 'Match people with the right tool.', 'interview']] }],
    [Pills, { h: 'Skills we notice.', lead: 'Nobody has all of them. We don’t either.', words: ['Clear writing', 'Patience', 'Code', 'Drawing', 'Listening', 'Markets'], imgs: ['fountain-pen', 'hands-together'] }],
    [Feature, { h: 'Room to grow sideways.', lead: 'Some people go deep. Some change direction. Tell us what you want to learn next and we will look for work that needs it.', img: 'red-peak', alt: 'A mountain peak lit red by the morning sun', items: [['Learn', 'Sit with another team.'], ['Lead', 'Own a small thing fully.'], ['Teach', 'Show others how.']] }],
    [Numerals, { h: 'How we get to know you.', items: [['Hello', 'A few lines about you and your work.'], ['A talk', 'About what you like, not trick questions.'], ['A task', 'Small, and close to the real job.'], ['A decision', 'You hear from us either way.']] }],
    [Ticket, { h: 'Your seat could be here.', lead: 'We do not keep a list of openings on this page. Tell us what you do well and what you would like to do next.', actions: [['/contact', 'Introduce yourself'], ['/company/about-us', 'About Aynzenix']], img: 'bright-lounge' }],
  ],
};

export const blogs = {
  route: '/company/blogs', slug: 'blogs', start: 'dark', serif: true,
  colours: ['#1b1d24', '#eff1f4', '#ffe45c', '#ffa58a', '#a8d4ff', '#c8e6a0'],
  sections: [
    [Arc, { h: 'Short reads for busy brokers.', lead: 'Plain explanations of the ideas behind trading technology. A minute each, no sign-up.', actions: [['#blogs-2', 'Pick a topic'], ['/contact', 'Suggest a topic']], img: 'newspapers', alt: 'A stack of folded newspapers' }],
    [Shelf, { h: 'Take one from the shelf.', lead: 'Five short reads further down this page, and one space for yours.', items: [['The spread', '#blogs-3'], ['Order types', '#blogs-4'], ['PAMM or MAM', '#blogs-5'], ['Going live', '#blogs-6'], ['Copy trading', '#blogs-7'], ['Your topic', '/contact']] }],
    [Feature, { h: 'What a spread really is.', lead: 'A market has two prices: one to buy and one to sell. The gap between them is the spread. It is a cost a trader pays without seeing a fee, which is why it deserves a clear explanation.', img: 'shoreline', alt: 'The line where a wave meets the sand', items: [['It moves', 'Often wider around news or in quiet hours.'], ['It differs', 'Each instrument has its own.'], ['It adds up', 'Most for people who trade often.']] }],
    [Columns, { h: 'Four orders, in plain words.', items: [['Market', 'Trade now, at the best price available. The final price can differ a little.', 'canyon-road'], ['Limit', 'Trade at this price or better.', 'footbridge'], ['Stop', 'Act once a price is reached.', 'misty-hills'], ['Stop limit', 'A stop that places a limit order.', 'van-road']] }],
    [Mosaic, { h: 'PAMM or MAM? Look at the account.', imgs: ['boardroom', 'planning-desk'], items: [['PAMM', 'Investors join one pool. Results are shared by percentage.'], ['MAM', 'Each investor keeps a separate account that follows the manager.'], ['In common', 'One manager, many investors, and rules agreed before the start.']] }],
    [Stamps, { h: 'Before a platform goes live.', lead: 'Four checks that are easy to forget in a busy launch week.', items: [['Read it aloud', 'Every message a client will see.'], ['Lose a password', 'Then try to get back in.'], ['Try a slow phone', 'On an ordinary connection.'], ['Ask a stranger', 'Can they place a demo trade alone?']] }],
    [Statement, { h: 'Copying a trader also copies the risk.', img: 'stargazer', items: [['Size it yourself', 'A copied trade should fit your own account.'], ['Look at bad weeks', 'They say more than the best one.'], ['Know how to stop', 'Find that button first.']] }],
    [Letter, { h: 'What should we explain next?', lead: 'If a client keeps asking you the same question, it is probably a good topic. Send it to us. These reads are general information, not investment advice.', actions: [['/contact', 'Send a question']], img: 'library-lamps' }],
  ],
};

export const partnership = {
  route: '/company/partnership', slug: 'partnership', start: 'dark',
  colours: ['#08282b', '#e9f7f6', '#6fe0d8', '#ffc06a', '#ffd8e0', '#c3ccff'],
  sections: [
    [Diagonal, { h: 'Some roads are better shared.', lead: 'You know people who need trading technology. We know how to build it. Let’s meet halfway.', actions: [['/contact', 'Talk partnership'], ['#partnership-2', 'See how it works']], img: 'footbridge', alt: 'A wooden footbridge leading into a green forest' }],
    [Feature, { h: 'A partner, not a logo on a wall.', lead: 'Good partnerships are small and specific. We start with one client or one idea and see how we work together.', img: 'handshake', alt: 'Two people shaking hands', items: [['Shared aim', 'We agree what success means.'], ['Clear roles', 'Clients know whom to ask.'], ['Open notes', 'No surprises for either side.']] }],
    [Lenses, { h: 'Three ways to work together.', items: [['Introduce', 'Bring us together with a broker who needs help.', 'cafe-laugh'], ['Integrate', 'Connect your product with ours.', 'phone-code'], ['Deliver', 'Work with us on a client project.', 'loft-team']] }],
    [Numerals, { h: 'From first coffee to first client.', items: [['Meet', 'Tell us who you serve.'], ['Fit', 'See where our work overlaps.'], ['Agree', 'Put roles and terms in writing.'], ['Begin', 'Start with one real project.']] }],
    [Hub, { h: 'Who fits around the table.', img: 'hands-together', alt: 'Many hands placed together', items: [['Consultants', 'Who guide new brokers.'], ['Payment firms', 'Who move money safely.'], ['Liquidity firms', 'Who quote prices.'], ['Educators', 'Who teach traders.'], ['Software makers', 'With a tool to connect.'], ['Agencies', 'Who bring brands to life.']] }],
    [Checker, { h: 'What you can count on.', imgs: ['meeting-table', 'signing', 'talk-room', 'window-meeting'], items: [['A real contact', 'Someone who knows your name and your clients.'], ['Useful material', 'Simple explanations you can pass on.'], ['Respect', 'Your client relationship stays yours.']] }],
    [Corners, { h: 'What makes it work.', lead: 'We have learned to talk about these early.', items: [['Trust', 'Say what you can do, and what you cannot.'], ['Pace', 'Agree on a rhythm that suits both teams.'], ['Care', 'Treat every shared client as your own.']] }],
    [Wave, { h: 'Shall we cross together?', lead: 'Write a few lines about your company and the people you serve. We will suggest where to begin.', actions: [['/contact', 'Start a partnership'], ['/company/about-us', 'About Aynzenix']], img: 'golden-gate' }],
  ],
};

export const contact = {
  route: '/contact', slug: 'contact', start: 'light',
  colours: ['#2b1030', '#fbeffa', '#ff9fd6', '#ffd166', '#b9c2ff', '#9ee6c3'],
  sections: [
    [Corner, { h: 'Good things start with hello.', lead: 'Tell us about your brokerage, your idea or the thing that is not working. A few honest lines are enough.', actions: [...contactActions, ['#contact-2', 'What to tell us']].slice(0, 3), img: 'old-phone', alt: 'A black rotary telephone against a dark blue wall', at: 'object-[60%_50%]' }],
    [Corners, { h: 'Three things that help us.', lead: 'Leave out what you don’t know yet.', items: [['Where you are', 'New idea, new licence or a running business.'], ['What you need', 'A platform, a service, or only an opinion.'], ['When it matters', 'A date, or simply “no rush”.']] }],
    [Prints, { h: 'What people ask us about.', lead: 'Your question does not have to fit one of these.', items: [['A new brokerage', 'Where do we begin?', 'white-building'], ['A platform', 'Which one suits our clients?', 'code-desk'], ['A connection', 'Can these two systems talk?', 'cables'], ['A partnership', 'Could we work together?', 'handshake']] }],
    [Numerals, { h: 'What happens after you write.', items: [['We read it', 'A person does, not a filter.'], ['We ask', 'Usually two or three short questions.'], ['We talk', 'With someone who knows the subject.'], ['We suggest', 'A next step, even if it is not us.']] }],
    [Lenses, { h: 'Who you may meet.', items: [['Someone who listens', 'To understand the business first.', 'interview'], ['Someone who builds', 'To say what is possible.', 'pair-work'], ['Someone who stays', 'To help after launch.', 'cafe-laugh']] }],
    [Pills, { h: 'Talk to us about', lead: 'Or about something we have not thought of yet.', words: ['Forex', 'Crypto', 'MT5', 'cTrader', 'Liquidity', 'Copy trading', 'PAMM'], imgs: ['london-river', 'busy-table'] }],
    [Mosaic, { h: 'No pressure. We mean it.', imgs: ['bright-lounge', 'talking-hands'], items: [['No scripts', 'We talk like people.'], ['No rush', 'Take the notes home and think.'], ['No jargon', 'Ask us to say it again, simpler.']] }],
    [Cutword, { h: ['Say', 'hello'], lead: 'While you think about your message, have a look around.', actions: [...contactActions, ['/documentation', 'Browse the guides'], ['/products/aynx-trader', 'See AynX Trader']].slice(0, 3), img: 'beach-dawn' }],
  ],
};

export const documentation = {
  route: '/documentation', slug: 'docs', start: 'dark', serif: true,
  colours: ['#0e2233', '#edf4f9', '#7cc8ff', '#ffd98a', '#b7f0c0', '#ffb9a3'],
  sections: [
    [Placard, { h: 'Find your way around Aynzenix.', lead: 'What each product is for, how they fit together and where to start. Written for people, not only for engineers.', actions: [['#docs-2', 'Open the shelf'], ['/contact', 'Ask for more detail']], img: 'round-library', alt: 'Curved shelves of a large round library' }],
    [Shelf, { h: 'Start with a product.', lead: 'Pick a spine to open its page.', items: [['AynX Trader', '/products/aynx-trader'], ['AynX Core', '/products/aynx-core'], ['AynX Copy', '/products/aynx-copy'], ['AynX Connect', '/products/aynx-connect'], ['PAMM', '/products/pamm'], ['MAM', '/products/mam']] }],
    [Layers, { h: 'How the pieces fit.', lead: 'From what a client touches, down to where prices come from.', items: [['AynX Trader', 'The screen where clients trade.'], ['Copy, PAMM and MAM', 'Ways to follow or be managed.'], ['AynX Core', 'Clients, accounts and daily work.'], ['AynX Connect', 'Links to platforms and partners.']] }],
    [Columns, { h: 'Read by role.', items: [['Owner', 'Begin with the turnkey pages: what you need, and in what order.', 'glass-museum'], ['Operations', 'Go to AynX Core.', 'planning-desk'], ['Dealer', 'See liquidity.', 'code-red'], ['Engineer', 'Try Connect.', 'code-desk']] }],
    [Stamps, { h: 'Words you will meet.', lead: 'Four terms that appear on almost every page.', items: [['Account group', 'Clients who share the same conditions.'], ['Symbol', 'The short name of something you can trade.'], ['Demo account', 'Practice with money that is not real.'], ['Back office', 'Where the team looks after clients.']] }],
    [Numerals, { h: 'Your first setup, in order.', items: [['Decide', 'Who are your clients and what will they trade?'], ['Choose', 'A platform and the products around it.'], ['Connect', 'Payments, checks and liquidity.'], ['Practise', 'Run a full day on demo.']] }],
    [Hub, { h: 'Follow a client through the system.', img: 'phone-laptop', alt: 'A person using a phone beside a laptop', items: [['Signs up', 'In your branded portal.'], ['Is checked', 'Documents are reviewed.'], ['Adds funds', 'Through your payment firm.'], ['Trades', 'On the platform you chose.'], ['Asks', 'And support sees the history.'], ['Returns', 'Because it all made sense.']] }],
    [Ticket, { h: 'Need the deeper version?', lead: 'Technical details depend on your setup, so we share them in conversation. Tell us which product you are working with.', actions: [['/contact', 'Ask for details'], ['/products/aynx-connect', 'About AynX Connect']], img: 'library-wall' }],
  ],
};
