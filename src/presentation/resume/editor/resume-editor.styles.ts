export const editorStyles = {
  shell: "bg-ground flex min-h-dvh flex-col",
  bar: "bg-ground/90 sticky top-0 z-40 backdrop-blur",
  barInner:
    "mx-auto flex w-full max-w-[1640px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 md:px-8",
  barLeft: "flex items-center gap-2",
  brand: "text-[15px] text-ink font-semibold tracking-[-0.01em]",
  brandRule: "bg-ink-15 h-4 w-px",
  actionRow: "flex flex-wrap items-center gap-1",
  quietLink: "text-small text-ink-70 hover:text-ink px-2 transition-colors duration-micro",
  nav: "hidden items-center gap-0.5 md:flex",
  navLink:
    "text-small text-ink-70 hover:text-ink hover:bg-ground-sunken rounded-pill px-3 py-1.5 transition-colors duration-micro",
  barRight: "flex items-center gap-2",
  localLink:
    "text-micro text-ink-70 hover:text-ink bg-ground-sunken rounded-pill px-3 py-1.5 transition-colors duration-micro",

  stage: "mx-auto w-full max-w-[1640px] flex-1 px-4 pb-8 md:px-8",
  grid: "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start",

  pane: "bg-ground-sunken flex flex-col rounded-panel lg:sticky lg:top-[76px]",
  paneHead: "flex flex-wrap items-center justify-between gap-2 px-4 pt-4 pb-2",
  paneTitle: "text-micro text-ink-45",
  paneNote: "text-micro text-ink-45",
  controlGroup: "relative flex flex-wrap items-center gap-1.5",
  controlLabel: "text-micro text-ink-45",
  chevron: "ml-1 inline",
  headRow: "flex flex-wrap items-center gap-1.5",
  editorBody: "h-[54vh] min-h-[380px] overflow-hidden px-1 pb-1 lg:h-[calc(100dvh-280px)]",

  savedBlock: "flex flex-col gap-2 px-4 pt-3 pb-4",
  savedLabel: "text-micro text-ink-45",
  savedList: "flex flex-wrap gap-1.5",
  chip: "bg-ground text-small text-ink hover:text-blue-deep rounded-pill px-3 py-1 transition-colors duration-micro",
  chipOn: "bg-ink text-small text-white rounded-pill px-3 py-1",
  quiet: "text-micro text-ink-45",

  paper: "flex flex-col gap-3",
  previewHead:
    "flex flex-wrap items-center gap-x-2 gap-y-2 rounded-panel bg-ground-sunken px-3 py-2.5",
  nameField:
    "text-body text-ink min-w-[140px] flex-1 bg-transparent px-2 py-1 font-medium focus:outline-none",
  actions: "flex flex-wrap items-center gap-2",
  pageCount: "text-micro text-ink-45 ml-auto tabular-nums",
  paperStage: "rounded-panel bg-ground-sunken flex min-h-[60vh] flex-col items-center p-4 md:p-8",

  empty: "flex min-h-[46vh] flex-col items-center justify-center gap-2 px-6 text-center",
  emptyTitle: "text-body text-ink font-medium",
  emptyNote: "text-small text-ink-70 max-w-[38ch] leading-[1.6]",
  message: "text-small text-ink max-w-[60ch] leading-[1.6]",

  menuRoot: "relative",
  menuTrigger:
    "text-small text-ink bg-ground hover:bg-blue-wash inline-flex max-w-[220px] items-center gap-1.5 truncate rounded-pill px-3 py-1.5 transition-colors duration-micro",
  menu:
    "bg-ground absolute top-[calc(100%+8px)] right-0 z-50 flex w-[300px] flex-col gap-1 rounded-panel p-2 shadow-float",
  menuLeft:
    "bg-ground absolute top-[calc(100%+8px)] left-0 z-50 flex w-[300px] flex-col gap-1 rounded-panel p-2 shadow-float",
  menuWide:
    "bg-ground absolute top-[calc(100%+8px)] left-0 z-50 flex w-[min(92vw,440px)] flex-col gap-4 rounded-panel p-4 shadow-float",
  menuItem:
    "hover:bg-ground-sunken flex w-full items-center justify-between gap-3 rounded-panel px-3 py-2 text-left text-small text-ink transition-colors duration-micro",
  menuItemOn:
    "bg-blue-wash flex w-full items-center justify-between gap-3 rounded-panel px-3 py-2 text-left text-small text-ink font-medium",
  menuNote: "text-micro text-ink-45 mt-1 block leading-[1.4]",
  menuField: "flex flex-col gap-2",
  menuLabel: "text-micro text-ink-70 flex items-center justify-between gap-3",
  menuValue: "text-micro text-ink font-medium tabular-nums",
  range: "accent-blue h-1.5 w-full cursor-pointer",
  presetRow: "flex flex-wrap gap-1.5",
  preset:
    "text-micro text-ink bg-ground-sunken hover:bg-blue-wash rounded-pill px-2.5 py-1 transition-colors duration-micro",
  menuInput:
    "text-small text-ink bg-ground-sunken w-full rounded-pill px-3 py-1.5 focus:outline-2 focus:outline-blue",
  menuRule: "bg-ink-15 h-px w-full",
  ok: "text-micro text-ink flex items-center gap-1 font-medium",
  bad: "text-micro text-ink font-medium",

  popover:
    "bg-ground absolute top-[calc(100%+8px)] right-0 z-50 flex max-h-[70vh] w-[340px] flex-col gap-1 overflow-y-auto rounded-panel p-2 shadow-float",
  popoverLeft: "right-auto left-0",
  popItem:
    "hover:bg-ground-sunken rounded-panel px-4 py-3 text-left text-small text-ink transition-colors duration-micro ease-out focus:outline-2 focus:outline-blue",
  popItemOn: "bg-blue-wash rounded-panel px-4 py-3 text-left text-small text-ink font-medium",
  popItemHead: "flex items-center justify-between gap-3",
  popItemMeta: "text-micro text-ink-45",
  popNote: "text-micro text-ink-45 mt-1 block leading-[1.4]",

  tuneWrap: "relative",
  tune: "pointer-events-none absolute top-[calc(100%+10px)] left-0 z-50 w-[min(94vw,620px)] origin-top-left scale-y-0 overflow-hidden rounded-panel bg-ground p-5 opacity-0 shadow-float",
  tuneOpen:
    "pointer-events-auto absolute top-[calc(100%+10px)] left-0 z-50 flex w-[min(94vw,620px)] origin-top flex-col gap-6 overflow-hidden rounded-panel bg-ground p-5 opacity-100 shadow-float",
  tuneGrid: "grid grid-cols-1 gap-5 sm:grid-cols-2",
  tuneField: "flex flex-col gap-2",
  tuneLabel: "text-micro text-ink-70 flex items-center justify-between gap-3",
  tuneValue: "text-micro text-ink font-medium tabular-nums",
  tuneRange: "accent-blue h-1.5 w-full cursor-pointer",
  tuneGroup: "flex flex-col gap-2.5",

  band: "flex h-[70vh] min-h-[460px] flex-col overflow-hidden rounded-panel",
  paneFill: "bg-ground-sunken min-h-0 flex-1 overflow-auto rounded-panel",
  editorFill: "min-h-0 flex-1 overflow-auto rounded-panel",
  sheetScroll: "min-h-0 flex-1 overflow-auto px-5 pb-8 md:px-8",
  warning: "bg-ground-sunken text-small text-ink mx-5 mt-5 rounded-panel px-4 py-3 md:mx-8",
  warningMark: "mr-1.5 inline",
  loading: "text-small text-ink-45 px-5 py-20",

  schema: "flex h-full flex-col overflow-auto",
  schemaGroup: "mt-4 first:mt-0",
  schemaKey: "text-micro text-ink-45 font-mono",
  schemaValue: "text-ink-70 mt-1 font-mono text-[13px]",
  schemaList: "text-ink-70 mt-1 font-mono text-[13px]",

  texFrame: "bg-ground-sunken flex min-h-0 flex-1 overflow-auto rounded-panel",
  texText: "text-micro text-ink font-mono leading-[1.6] whitespace-pre-wrap",
  findings: "flex flex-col gap-1 px-1 pt-3",
  finding: "text-micro text-ink flex items-start gap-2 leading-[1.5]",
  findingMark: "mt-0.5 shrink-0",

  hoverPane: "relative z-[60]",
  hoverTrigger:
    "bg-ground text-micro text-ink-70 hover:bg-blue-wash inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 transition-colors duration-micro",
  hoverBody:
    "bg-ground pointer-events-none absolute top-[calc(100%+8px)] left-0 z-[70] w-[min(88vw,540px)] origin-top-left scale-y-0 overflow-hidden rounded-panel opacity-0 shadow-float",
  hoverBodyOpen:
    "bg-ground pointer-events-auto absolute top-[calc(100%+8px)] left-0 z-[70] w-[min(88vw,540px)] origin-top scale-y-100 overflow-hidden rounded-panel opacity-100 shadow-float",
  hoverInner: "bg-ground max-h-[46vh] overflow-auto p-5",

  footer: "bg-ground-sunken mt-8",
  footerInner:
    "mx-auto flex w-full max-w-[1640px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-10 md:px-8",
  footerNote: "text-small text-ink-70 max-w-[46ch] leading-[1.6]",
  footerLinks: "flex flex-wrap items-center gap-4",
  footerLink: "text-micro text-ink-70 hover:text-ink transition-colors duration-micro",
} as const
