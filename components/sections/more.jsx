import { Checker, Columns, Feature, Hub, Layers, Mosaic, Numerals, Pills, Prints, Shelf, Statement } from './kit';
import { Sections } from './page';

// Two more sections for each page that had six or seven. They go in just before the last section.
const pages = {
  market: ['dark', [
    [Layers, { h: 'One calm screen, four quiet layers.', lead: 'Clients see the top. The rest keeps it simple.', items: [['The view', 'Markets, news and orders together.'], ['The lists', 'What each client chooses to follow.'], ['The rules', 'Which markets appear for whom.'], ['The sources', 'Prices from your providers.']] }],
    [Checker, { h: 'A day with AynX Market.', imgs: ['coffee-desk', 'typing', 'phone-laptop', 'london-river'], items: [['Morning', 'See what moved overnight.'], ['Midday', 'Keep an eye on a short list.'], ['Evening', 'Make a note for tomorrow.']] }],
  ]],
  vertex: ['light', [
    [Hub, { h: 'Your brokerage, roped together.', img: 'red-peak', alt: 'A mountain peak lit red by the morning sun', items: [['Clients', 'One place to trade.'], ['Dealers', 'A clear view of the day.'], ['Support', 'Answers close at hand.'], ['Partners', 'Their own way in.'], ['Finance', 'Records that agree.'], ['Your brand', 'On every screen.']] }],
    [Numerals, { h: 'Pack for the climb.', items: [['Accounts', 'Decide the types you will offer.'], ['Markets', 'Choose what clients can trade.'], ['People', 'Give each role its access.'], ['Practice', 'Run a full day on demo.']] }],
  ]],
  sirix: ['light', [
    [Mosaic, { h: 'Every circle needs good manners.', imgs: ['cafe-laugh', 'gallery-talk'], items: [['Speak plainly', 'Explain the idea, not only the trade.'], ['Show the risk', 'Losses belong in the story too.'], ['Leave room', 'Anyone can disagree or walk away.']] }],
    [Pills, { h: 'What people share.', lead: 'A social platform gives every one of these a home.', words: ['Ideas', 'Questions', 'Mistakes', 'Watchlists', 'Lessons', 'Wins'], imgs: ['shared-laptop', 'study-group'] }],
  ]],
  ark: ['light', [
    [Columns, { h: 'Made for the long build.', items: [['Plan for years', 'Choices today should still make sense later.', 'white-building'], ['Grow by floors', 'Add a market or a region at a time.', 'glass-museum'], ['Keep the drawings', 'Decisions are written down.', 'planning-desk'], ['Open the doors', 'New staff find their way.', 'quiet-office']] }],
    [Statement, { h: 'Strong things are usually simple.', img: 'grey-towers', items: [['Few parts', 'Only what your business needs.'], ['Known parts', 'Your team can explain each one.'], ['Spare parts', 'A plan for the day something fails.']] }],
  ]],
  mt5: ['light', [
    [Shelf, { h: 'What comes in the box.', lead: 'The parts of MetaTrader 5 that brokers and traders ask about most.', items: [['Forex'], ['Stocks'], ['Futures'], ['Hedging'], ['Netting'], ['Expert Advisors']] }],
    [Layers, { h: 'Who works where.', lead: 'The same platform looks different from each chair.', items: [['Trader', 'Charts, orders and history.'], ['Dealer', 'Prices, sessions and requests.'], ['Manager', 'Clients, groups and balances.'], ['Administrator', 'Servers, access and settings.']] }],
  ]],
  ctrader: ['light', [
    [Prints, { h: 'Four kinds of careful trader.', lead: 'They ask different questions of the same screen.', items: [['The reader', 'Wants to see market depth.', 'phone-laptop'], ['The builder', 'Writes cBots and tests them.', 'code-red'], ['The follower', 'Studies a strategy first.', 'shared-laptop'], ['The traveller', 'Needs the same view on a phone.', 'wing']] }],
    [Hub, { h: 'What sits around your cTrader.', img: 'code-desk', alt: 'A laptop with code on a white desk', items: [['Your brand', 'Name, colours and links.'], ['Client area', 'Sign-up and accounts.'], ['Payments', 'Money in and out.'], ['Liquidity', 'The depth behind a price.'], ['Partners', 'Referrals, kept in order.'], ['Support', 'People who know the platform.']] }],
  ]],
  ntrader: ['light', [
    [Feature, { h: 'A desk that remembers you.', lead: 'Long sessions are easier when the workspace is where you left it: same windows, same lists, same order.', img: 'window-desk', alt: 'A laptop on a bright desk by tall windows', items: [['Settle in', 'Open and carry on.'], ['Stay focused', 'Hide what you don’t need.'], ['Step away', 'Pick up on another screen.']] }],
    [Columns, { h: 'The hours of a trading day.', items: [['Before the open', 'Read, plan and choose what to ignore.', 'coffee-desk'], ['The busy part', 'Act on the plan.', 'typing'], ['The quiet part', 'Tidy the list.', 'notebook-desk'], ['After the close', 'Write it down.', 'fountain-pen']] }],
  ]],
  pamm: ['dark', [
    [Hub, { h: 'Everyone around the same pool.', img: 'open-sea', alt: 'A calm green sea in the evening', items: [['Managers', 'Trade one master account.'], ['Investors', 'Join with their own amount.'], ['Your brokerage', 'Sets the rules.'], ['Support', 'Can explain each share.'], ['Finance', 'Sees joins and exits.'], ['Partners', 'Introduce new investors.']] }],
    [Checker, { h: 'Agree on these before day one.', imgs: ['signing', 'boardroom', 'planning-desk', 'handshake'], items: [['Joining', 'When can an investor come in?'], ['Fees', 'What does a manager earn, and when?'], ['Leaving', 'How does someone take money out?']] }],
  ]],
};

export default function More({ of }) {
  const [start, list] = pages[of];
  return <Sections list={list} slug={`${of}-more`} start={start} />;
}
