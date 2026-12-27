'use client';

import { useRef, useState } from 'react';

const solutions = [
  { title: 'Trading platforms', tag: 'EXECUTION', image: 'vortex-terminal.jpg', text: 'Bring your trading workspace into the bigger picture.', href: '/products/aynx-trader' },
  { title: 'CRM & back office', tag: 'OPERATIONS', image: 'core/office.jpg', text: 'Connect client journeys, accounts and daily operations.', href: '/products/aynx-core' },
  { title: 'Liquidity connections', tag: 'ECOSYSTEM', image: 'vortex-city.jpg', text: 'Explore connectivity around your liquidity setup.', href: '/turnkey/liquidity-provider' },
  { title: 'Investor experiences', tag: 'ALLOCATION', image: 'core/meeting.jpg', text: 'Connect managers and investors through a considered workflow.', href: '/products/pamm' },
  { title: 'Partner integrations', tag: 'GROWTH', image: 'core/handshake.jpg', text: 'Make room for the tools and partners your business needs.', href: '/contact' },
];
const workflows = [
  ['Account onboarding', 'core/signup.jpg', 'From first interaction to a connected account journey.'],
  ['Operational reporting', 'core/analytics.jpg', 'Bring relevant information into a clearer daily view.'],
  ['Partner workflows', 'core/handshake.jpg', 'Connect the teams and services around your brokerage.'],
  ['Platform connectivity', 'vortex-terminal.jpg', 'Shape your integration around your trading setup.'],
];
const process = [
  ['Discovery & requirements', 'We learn about your platforms, workflows and the connections you want to make.'],
  ['Map the integration', 'Together, we define data flows, responsibilities and the scope of the connection.'],
  ['Configure & connect', 'Build the agreed connections around your systems and operating model.'],
  ['Validate the workflow', 'Review account journeys, data handling and expected behaviour before launch.'],
  ['Launch & evolve', 'Plan the handover and next steps as your ecosystem grows.'],
];
function Arrow({ children = '↗' }) { return <span aria-hidden="true">{children}</span>; }
function LinkButton({ href = '/contact', children, light = false }) { return <a className={`axc-button${light ? ' axc-button-light' : ''}`} href={href}>{children}<Arrow /></a>; }
function Image({ src, alt, className = '', eager = false }) { return <img className={className} src={`/images/${src}`} alt={alt} width="1000" height="720" loading={eager ? 'eager' : 'lazy'} />; }
function CarouselButtons({ track, label, onStep }) {
  function move(direction) { const el = track.current; if (el && el.scrollWidth <= el.clientWidth + 2 && onStep) { onStep(direction); return; } if (el) el.scrollBy({ left: direction * (el.firstElementChild.getBoundingClientRect().width + 18), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <div className="axc-carousel-buttons"><button type="button" aria-label={`Previous ${label}`} onClick={() => move(-1)}><Arrow>←</Arrow></button><span>Explore the possibilities</span><button type="button" aria-label={`Next ${label}`} onClick={() => move(1)}><Arrow>→</Arrow></button></div>;
}

export default function ConnectExperience() {
  const solutionsTrack = useRef(null);
  const workflowTrack = useRef(null);
  const [story, setStory] = useState(0);
  const [solutionOffset, setSolutionOffset] = useState(0);
  const visibleSolutions = [...solutions.slice(solutionOffset), ...solutions.slice(0, solutionOffset)];
  const [activeWorkflow, setActiveWorkflow] = useState(0);
  const [area, setArea] = useState('Trading platform');
  const [stage, setStage] = useState('Planning a new setup');
  const [timeline, setTimeline] = useState('Exploring options');
  const storyImages = ['core/office.jpg', 'core/meeting.jpg', 'core/working.jpg'];
  const contactQuery = new URLSearchParams({ interest: 'AynX Connect', integration: area, stage, timeline }).toString();

  return <main className="axc-page">
    <section className="axc-hero" aria-labelledby="axc-title">
      <Image className="axc-hero-image" src="pamm-hero-city.jpg" alt="Expansive city skyline connecting a world of financial businesses" eager />
      <div className="axc-hero-shade" />
      <div className="axc-hero-top"><span className="axc-eyebrow">AYNX CONNECT / BUILT AROUND YOUR WORLD</span><span className="axc-hero-index">01 — 07</span></div>
      <h1 id="axc-title">Connection <em>without limits.</em><br />Discover what comes next.</h1>
      <div className="axc-hero-bottom"><p>Your platforms. Your people. Your possibilities.<br />Bring them together in an ecosystem that feels like your own.</p><LinkButton href="#axc-discover" light>Explore AynX Connect</LinkButton><a className="axc-scroll" href="#axc-discover">SCROLL TO DISCOVER <Arrow>↓</Arrow></a></div>
    </section>

    <section className="axc-section axc-discover" id="axc-discover" aria-labelledby="axc-discover-title">
      <div className="axc-section-heading axc-center"><span className="axc-eyebrow">ONE ECOSYSTEM. MORE POSSIBILITIES.</span><h2 id="axc-discover-title">Discover <em>your next</em><br /><em>connection.</em></h2><p>Explore the building blocks of a more connected brokerage.</p></div>
      <div className="axc-solutions" ref={solutionsTrack} tabIndex="0" aria-label="Integration solutions; scroll to explore">
        {visibleSolutions.map((item, i) => <article className={`axc-solution axc-solution-${i}`} key={item.title}><Image src={item.image} alt={item.title} eager /><div className="axc-solution-shade" /><div className="axc-solution-copy"><span className="axc-pill">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><a href={item.href}>Explore connection <Arrow /></a></div></article>)}
      </div><CarouselButtons track={solutionsTrack} label="connections" onStep={direction => setSolutionOffset(current => (current + direction + solutions.length) % solutions.length)} />
    </section>

    <section className="axc-section axc-about" aria-labelledby="axc-about-title">
      <div className="axc-about-top"><div className="axc-copy"><span className="axc-eyebrow">A MORE CONNECTED PERSPECTIVE</span><h2 id="axc-about-title">Your systems.<br /><em>Working together.</em></h2><p>Good connections start with understanding your business. AynX Connect brings your platforms, operations and partner tools into one considered conversation.</p><LinkButton href="#axc-process">See how we work</LinkButton></div><div className="axc-story"><Image src={storyImages[story]} alt={['A modern office built for collaborative work', 'A team planning a connected business workflow', 'A focused workspace for day-to-day operations'][story]} eager /><button type="button" aria-label="View next workspace image" onClick={() => setStory((story + 1) % storyImages.length)}><Arrow>→</Arrow></button><span className="axc-image-caption">A CLEARER WORKING PICTURE / 0{story + 1}</span></div></div>
      <div className="axc-feature-heading"><div><span className="axc-eyebrow">DESIGNED AROUND THE EVERYDAY</span><h3>Connected workflows.</h3></div><span className="axc-small-note">Select a workflow to explore.</span></div>
      <div className="axc-workflows" ref={workflowTrack} tabIndex="0" aria-label="Featured workflows">
        {workflows.map(([title, image, description], i) => <button type="button" key={title} aria-pressed={activeWorkflow === i} className={`axc-workflow${activeWorkflow === i ? ' is-active' : ''}`} onClick={() => setActiveWorkflow(i)}><Image src={image} alt="" eager /><div><span>0{i + 1} / CONNECT</span><h4>{title}</h4>{activeWorkflow === i && <p>{description}</p>}</div><span className="axc-workflow-arrow" aria-hidden="true">↗</span></button>)}
      </div><CarouselButtons track={workflowTrack} label="workflows" onStep={direction => setActiveWorkflow(current => (current + direction + workflows.length) % workflows.length)} />
    </section>

    <section className="axc-section axc-foundation" aria-labelledby="axc-foundation-title"><div className="axc-copy"><span className="axc-eyebrow">THE FOUNDATION FOR WHAT’S NEXT</span><h2 id="axc-foundation-title">Built around<br /><em>your bigger picture.</em></h2><p>Every brokerage has its own structure. We start with your existing tools and future plans, then shape an integration approach around the way you operate.</p><LinkButton>Talk through your setup</LinkButton><div className="axc-foundation-values"><div><span aria-hidden="true">✧</span><h3>Thoughtful planning</h3><p>Requirements before assumptions.</p></div><div><span aria-hidden="true">◎</span><h3>A flexible approach</h3><p>Your workflow sets the direction.</p></div></div></div><div className="axc-foundation-photo"><Image src="vortex-institutional.jpg" alt="Modern towers representing a strong foundation for a connected brokerage" eager /><span>YOUR BUSINESS. A CONNECTED FOUNDATION.</span></div></section>

    <section className="axc-section axc-editorial" aria-labelledby="axc-editorial-title"><div className="axc-editorial-images"><Image src="core/working.jpg" alt="A considered workspace for focused operational work" eager /><Image src="core/meeting.jpg" alt="People coming together to plan an integrated experience" eager /><span className="axc-editorial-label">DETAILS MAKE THE DIFFERENCE.</span></div><div className="axc-copy"><span className="axc-eyebrow">LESS FRICTION. MORE POSSIBILITY.</span><h2 id="axc-editorial-title">The connected experience<br /><em>you’ll remember.</em></h2><p>Move beyond isolated tools. Create a more considered journey between your trading platforms, client operations and the partners that support your business.</p><p>From the first conversation to the finer workflow details, we keep the whole experience in view.</p><LinkButton href="#axc-plan" light>Plan your connection</LinkButton></div></section>

    <section className="axc-section axc-plan" id="axc-plan" aria-labelledby="axc-plan-title"><div className="axc-plan-top"><div className="axc-copy"><span className="axc-eyebrow">MAKE ROOM FOR A BETTER WORKFLOW</span><h2 id="axc-plan-title">Discover<br /><em>a simpler connection.</em></h2><p>Tell us where you are and what you want to connect. Start a conversation shaped around your plans.</p><a className="axc-text-link" href="#axc-process">Our approach <Arrow /></a></div><div className="axc-plan-visual"><Image src="core/office.jpg" alt="Light-filled workspace for a more connected team" eager /><form className="axc-plan-form" action="/contact" method="get"><span className="axc-eyebrow">LET’S BUILD YOUR NEXT CONNECTION</span><h3>Plan your<br /><em>next chapter.</em></h3><input type="hidden" name="interest" value="AynX Connect" /><label>What would you like to connect?<select name="integration" value={area} onChange={e => setArea(e.target.value)}><option>Trading platform</option><option>CRM & back office</option><option>Liquidity ecosystem</option><option>Partner tools</option><option>Custom integration</option></select></label><label>Where are you today?<select name="stage" value={stage} onChange={e => setStage(e.target.value)}><option>Planning a new setup</option><option>Connecting existing systems</option><option>Expanding our ecosystem</option></select></label><label>Your timeline<select name="timeline" value={timeline} onChange={e => setTimeline(e.target.value)}><option>Exploring options</option><option>Within 1–3 months</option><option>Ready to discuss</option></select></label><button className="axc-button" type="submit">Discuss my setup <Arrow /></button><p>Continue to our contact page with your preferences.</p></form></div></div><div className="axc-service-grid">{[['⌘', 'Platform connections', 'Put your trading tools in context.'], ['⇄', 'Operational workflows', 'Bring the everyday into focus.'], ['◎', 'Partner ecosystem', 'Make space for your next connection.'], ['◇', 'A considered rollout', 'Plan, validate and move forward.']].map(([icon, title, text]) => <a href={`/contact?${contactQuery}`} className="axc-service" key={title}><span className="axc-service-icon" aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{text}</p></div><Arrow>↗</Arrow></a>)}</div></section>

    <section className="axc-section axc-process" id="axc-process" aria-labelledby="axc-process-title"><div className="axc-process-intro"><span className="axc-eyebrow">FROM CONVERSATION TO CONNECTION</span><h2 id="axc-process-title">How we<br /><em>bring it together.</em></h2><p>A clear process. A shared direction.<br />A connection built around your business.</p><div className="axc-process-image"><Image src="core/tower.jpg" alt="Architectural detail representing a structured integration process" eager /><a href="/contact" className="axc-consultation">Let’s talk<br /><em>your setup.</em><Arrow /></a></div></div><div className="axc-process-list">{process.map(([title, description], i) => <article key={title}><span className="axc-process-number">0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div><Arrow /></article>)}<a className="axc-process-contact" href="/contact">Your next connection starts here. <span>Let’s talk <Arrow /></span></a></div></section>
  </main>;
}
