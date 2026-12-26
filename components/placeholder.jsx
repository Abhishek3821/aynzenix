/** Shown for a registered route that has no design yet. */
export default function Placeholder({ page }) {
  return (
    <main className="grid min-h-[calc(100svh-64px)] grid-cols-[1.1fr_1fr] items-center gap-[clamp(30px,6vw,100px)] px-[max(28px,calc((100vw-1350px)/2))] py-20 [background:radial-gradient(ellipse_at_90%_15%,#7543d626,transparent_65%),var(--brand-background)] max-md:grid-cols-1 max-md:gap-10 max-md:px-6 max-md:py-[55px]">
      <div>
        <p className="text-[11px] tracking-[3px] text-(--brand-violet)">{page.group}</p>
        <h1 className="mt-[18px] mb-[22px] text-[clamp(40px,5vw,76px)] leading-[1.05] font-semibold tracking-[-.045em]">{page.label}</h1>
        <p className="max-w-[450px] text-[17px] leading-[1.7] text-(--brand-muted-dark)">{page.description}</p>
        <span className="mt-8 block text-[12px] text-(--brand-muted-dark)">Page design coming soon</span>
        <a className="mt-5 inline-flex items-center gap-[35px] rounded-lg border border-[#ffffff25] px-5 py-[15px] text-[13px]" href="/">Back to homepage <span aria-hidden="true">↗</span></a>
      </div>
      <img className="aspect-[1.2] max-h-[470px] w-full rounded-[20px] border border-[#ffffff12] object-cover max-md:aspect-[1.5] max-md:max-h-[300px]" src={`/images/${page.image}`} alt="" width="800" height="600" />
    </main>
  );
}
