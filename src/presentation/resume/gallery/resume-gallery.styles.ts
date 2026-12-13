export const galleryStyles = {
  shell: "bg-ground min-h-dvh",
  bar: "bg-ground sticky top-0 z-40 border-b border-ink-15",
  barInner:
    "mx-auto flex h-[64px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8",
  crumb: "text-micro text-ink-45",
  brand: "text-[15px] font-semibold tracking-[-0.01em] text-ink",

  page: "mx-auto w-full max-w-[1440px] px-5 py-14 md:px-8 md:py-20",
  head: "max-w-[56ch]",
  title: "text-title text-ink max-w-[16ch]",
  lead: "text-body text-ink-70 mt-6",

  grid: "mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3",

  item: "bg-ground-sunken rounded-panel p-5 transition-colors duration-micro ease-out hover:bg-blue-wash",
  foot: "mt-5 flex flex-col gap-1",
  name: "text-body text-ink font-medium",
  meta: "text-micro text-ink-70 mt-2 block max-w-[44ch]",

  frame: "relative mt-6 flex h-[420px] justify-center overflow-hidden rounded-panel",
  canvas: "w-[794px] shrink-0 origin-top-left [zoom:0.41]",
} as const