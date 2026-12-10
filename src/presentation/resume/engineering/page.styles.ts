export const resumePage = {
  body: "min-h-dvh",
  header: "border-b border-line",
  headerInner:
    "mx-auto flex w-full max-w-5xl flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8",
  wordmark: "text-[15px] font-medium tracking-tight",
  headerMeta: "flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted",
  headerLink: "transition-colors hover:text-ink",
  main: "mx-auto w-full max-w-5xl px-5 pb-24 sm:px-8",
  intro: "max-w-3xl py-16 sm:py-24",
  status:
    "inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-rosewood",
  title:
    "mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.035em]",
  lead: "mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl",
  actions: "mt-8 flex flex-wrap items-center gap-x-6 gap-y-3",
  primary:
    "inline-flex items-center rounded-full bg-rosewood px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90",
  secondary:
    "text-sm underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current",
  section: "grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-line py-14 lg:grid-cols-[14rem_minmax(0,1fr)]",
  sectionTitle: "text-sm font-medium text-ink",
  sectionBody: "max-w-2xl space-y-5 text-[15px] leading-relaxed text-body",
  code: "overflow-x-auto rounded-[10px] bg-wash p-5 font-mono text-[13px] leading-[1.75] text-ink",
  steps: "grid gap-6",
  step: "grid gap-1.5 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-4",
  stepNumber: "text-sm tabular-nums text-muted",
  stepTitle: "text-[15px] font-medium text-ink",
  stepBody: "mt-1 text-[15px] leading-relaxed text-body",
  checks: "grid gap-3",
  check: "grid gap-1 border-l border-line pl-4",
  checkTitle: "text-[15px] font-medium text-ink",
  checkBody: "text-[15px] leading-relaxed text-body",
  list: "grid list-disc gap-2 pl-5",
  footer: "border-t border-line",
  footerInner:
    "mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8",
} as const
