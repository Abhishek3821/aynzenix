const steps = [
  ['Apply', 'The client registers and sends their details.', 'learning-workspace.jpg', 1000, 650, 'Hands pointing at a laptop screen.', <path key="i" d="M14 6h16l8 8v28H14zM30 6v8h8M20 24h12M20 32h12" />],
  ['Verify', 'Your team reviews documents and approves the profile.', 'vortex-analytics.jpg', 720, 480, 'A laptop showing an analytics dashboard.', <path key="i" d="M24 5 40 11v12c0 10-7 16-16 20C15 39 8 33 8 23V11zM16 24l6 6 11-12" />],
  ['Fund', 'A deposit is received and matched to the account.', 'vortex-assets.jpg', 720, 480, 'A coin in front of a market screen.', <path key="i" d="M7 13h32v26H7zM7 13l26-7v7M31 22h11v9H31z" />],
  ['Trade', 'The account is active and visible in your workspace.', 'vortex-terminal.jpg', 720, 480, 'A laptop, phone and watch showing charts.', <path key="i" d="M12 10v28M9 18h6v12H9zM24 6v30M21 12h6v16h-6zM36 14v28M33 20h6v14h-6z" />],
];

export default function Journey() {
  return (
    <ol className="mx-auto grid max-w-[1400px] grid-cols-4 gap-5 max-lg:grid-cols-2 max-[37.5625rem]:grid-cols-[minmax(0,1fr)]">
      {steps.map(([title, text, image, width, height, alt, icon], i) => (
        <li key={title} className="relative overflow-hidden rounded-[22px] border border-[#b899f52e] bg-[linear-gradient(160deg,#7543d624,transparent_65%)] pb-7">
          <img className="block h-[170px] w-full object-cover" src={`/images/${image}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          <svg className="relative -mt-7 mb-[18px] ml-6 block size-14 rounded-2xl border border-[#b899f540] bg-[#17172a] fill-none stroke-[#3acac8] stroke-2 p-3 [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 48 48" aria-hidden="true">{icon}</svg>
          <h3 className="px-6 text-[clamp(18px,1.5vw,23px)] font-semibold tracking-[-.02em]">{title}</h3>
          <p className="mt-2.5 px-6 text-[14px] leading-[1.7] text-[#b4aec4]">{text}</p>
          <span aria-hidden="true" className="absolute top-[186px] right-[22px] text-[44px] font-semibold text-[#b899f540]">{i + 1}</span>
        </li>
      ))}
    </ol>
  );
}
