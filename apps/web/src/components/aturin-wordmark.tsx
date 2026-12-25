export function AturinWordmark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="size-5 shrink-0"
        fill="none"
      >
        <path
          d="M1 1h18v18H1z"
          stroke="var(--primary)"
          strokeWidth="1.6"
        />
        <path
          d="m5.5 15 4.5-10 4.5 10m-6.7-3.3h4.4"
          stroke="var(--primary)"
          strokeLinecap="square"
          strokeWidth="1.6"
        />
      </svg>
      <span className="text-[16px] leading-none font-bold tracking-[-0.03em]">
        ATURIN
      </span>
    </span>
  );
}
