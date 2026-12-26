export const lightTone = 'border-(--brand-border) bg-(--brand-white) text-(--brand-ink) hover:border-[#b899f5] hover:bg-[#fbf9ff]';

// Colours, margins, gap, left padding and text size come from each use, so no utility is set twice.
export default function EditorialLink({ className, children, ...props }) {
  return (
    <a className={`group/link inline-flex min-h-[46px] items-center justify-between rounded-[30px] border py-1 pr-[5px] [transition:border-color_.25s,background-color_.25s] motion-reduce:[transition:none] ${className}`} {...props}>
      <span>{children}</span>
      <span className="grid h-[35px] w-[35px] shrink-0 place-items-center rounded-[50%] bg-(--brand-primary) text-[16px] text-(--brand-white) [transition:background-color_.25s] group-hover/link:bg-(--brand-primary-hover) motion-reduce:[transition:none]" aria-hidden="true">↗</span>
    </a>
  );
}
