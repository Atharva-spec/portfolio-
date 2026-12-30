type IconName = "arrowUpRight" | "arrowDown" | "arrowLeft" | "close" | "spark" | "theme" | "pin" | "send" | "more" | "pause" | "play";

const shapes = {
  arrowUpRight: <path d="M6 18 18 6M8 6h10v10" />,
  arrowDown: <path d="M12 4v16m-6-6 6 6 6-6" />,
  arrowLeft: <path d="M20 12H4m6-6-6 6 6 6" />,
  close: <path d="M5 5 19 19M19 5 5 19" />,
  spark: <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />,
  theme: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" stroke="none" /></>,
  pin: <><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></>,
  send: <><path d="m3 11 18-8-8 18-2.5-7.5L3 11Z" /><path d="M10.5 13.5 21 3" /></>,
  more: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
  pause: <path d="M8 5v14m8-14v14" strokeWidth="2.5" />,
  play: <path d="m8 5 11 7-11 7z" />,
} satisfies Record<IconName, React.ReactNode>;

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg className={`ui-icon${className ? ` ${className}` : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[name]}</svg>;
}
