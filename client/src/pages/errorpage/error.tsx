import React from "react";
import { RefreshCw, Home, Terminal, Bug, Link2, Server, ChevronRight } from "lucide-react";

/**
 * Web Scraper Error Page (Tailwind-only animations)
 * - No Framer Motion
 * - Neon cyber/dark theme to match previous terminal/scraper aesthetics
 * - Fully responsive and accessible
 * - Drop-in component: <ScraperErrorPage .../>
 */

export type ScraperErrorPageProps = {
  code?: string; // e.g. "429"
  title?: string; // e.g. "Too Many Requests"
  message?: string; // short summary
  hint?: string; // recovery hint
  url?: string; // the URL that failed
  userAgent?: string;
  onRetry?: () => void;
  homeHref?: string;
  logHref?: string;
  traceId?: string;
  timestamp?: string; // ISO string
  details?: string; // longer stack/trace/log text
};

const defaultDetails = `# Request Trace\n- Phase: fetch -> parse -> extract\n- Parser: cheerio\n- Retried: 3x with exponential backoff\n- Error: HTTP 429 (rate limited)\n- Next retry window: +15 minutes\n`;

export default function ScraperErrorPage({
  code = "ERR-429",
  title = "Rate Limited",
  message = "Our crawler tripped a site throttle while fetching content.",
  hint = "Slow down the crawl, rotate proxies, or enable human-like delays.",
  url = "https://example.com/articles/123",
  userAgent =
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
  onRetry,
  homeHref = "/",
  logHref = "#logs",
  traceId = "trace_7f3c1d",
  timestamp = new Date().toISOString(),
  details = defaultDetails,
}: ScraperErrorPageProps) {
  return (
    <div className="min-h-screen w-full bg-neutral-950 text-neutral-100 relative overflow-hidden">
      {/* Grid / cyber glow background */}
      <BackgroundGrid />

      <main className="relative z-10 mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <div className="text-center animate-fade-in-up">
          <GlitchText text="Scraper Error" className="text-3xl sm:text-5xl font-black tracking-tight" />
          <p className="mt-3 text-sm sm:text-base text-neutral-300">
            Something went sideways while crawling your target. Don't worry—we saved the context.
          </p>
        </div>

        {/* Card */}
        <section className="mt-10 rounded-2xl border border-neutral-800/80 bg-neutral-900/60 backdrop-blur-xl shadow-2xl animate-fade-in-up [animation-delay:80ms]">
          <div className="p-6 sm:p-8">
            {/* Header row */}
            <div className="flex items-start gap-4">
              <CrawlerAvatar />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Badge>{code}</Badge>
                  <h2 className="text-xl sm:text-2xl font-semibold text-neutral-50">{title}</h2>
                </div>
                <p className="mt-2 text-neutral-300 text-sm sm:text-base">{message}</p>
              </div>
            </div>

            {/* Meta list */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <MetaRow icon={<Link2 className="h-4 w-4" />} label="URL" value={url} copyable />
              <MetaRow icon={<Terminal className="h-4 w-4" />} label="User-Agent" value={userAgent} copyable />
              <MetaRow icon={<Server className="h-4 w-4" />} label="Trace ID" value={traceId} copyable />
              <MetaRow icon={<Bug className="h-4 w-4" />} label="Timestamp" value={new Date(timestamp).toLocaleString()} />
            </div>

            {/* Hint */}
            <Callout>{hint}</Callout>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
              <ActionButton onClick={onRetry} Icon={RefreshCw} label="Retry Crawl" emphasis />
              <ActionLink href={logHref} Icon={Terminal} label="View Logs" />
              <ActionLink href={homeHref} Icon={Home} label="Go Home" />
            </div>

            {/* Details */}
            <details className="group mt-6 rounded-xl border border-neutral-800/80 bg-neutral-950/60">
              <summary className="cursor-pointer select-none list-none px-4 py-3 flex items-center justify-between">
                <span className="font-medium text-neutral-200 flex items-center gap-2">
                  <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                  Error context
                </span>
                <span className="text-xs text-neutral-400">(open)</span>
              </summary>
              <pre className="px-4 pb-4 text-xs leading-relaxed whitespace-pre-wrap text-neutral-300">
                {details}
              </pre>
            </details>
          </div>

          {/* Animated scanner bar */}
          <ScannerBar />
        </section>

        {/* Tiny footer */}
        <p className="mt-8 text-center text-xs text-neutral-500">
          Need robust scraping? Tune concurrency, rotate IPs, and respect robots.txt.
        </p>
      </main>

      <StyleTags />
    </div>
  );
}

/* ------------------------ Subcomponents ------------------------ */

function BackgroundGrid() {
  return (
    <>
      {/* radial glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[60rem] rounded-full blur-3xl opacity-30 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-fuchsia-500/20" />
      </div>
      {/* grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:linear-gradient(transparent,transparent_calc(100%-1px)),linear-gradient(90deg,transparent,transparent_calc(100%-1px)),linear-gradient(rgba(255,255,255,0.04),rgba(255,255,255,0.04))] [background-size:100%_24px,24px_100%,24px_24px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
      />
    </>
  );
}

function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`relative inline-block ${className} glitch`} data-text={text}>
      <span className="relative z-10">{text}</span>
      <span aria-hidden className="glitch-layer" />
      <span aria-hidden className="glitch-layer2" />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      {children}
    </span>
  );
}

function MetaRow({
  icon,
  label,
  value,
  copyable,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  copyable?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="group rounded-lg border border-neutral-800/80 bg-neutral-950/40 p-3">
      <div className="flex items-center gap-2 text-neutral-400">
        {icon}
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <code className="text-xs sm:text-[13px] text-neutral-200 truncate">{value}</code>
        {copyable && (
          <button
            type="button"
            aria-label={`Copy ${label}`}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(value);
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              } catch {}
            }}
            className="text-[11px] rounded-md border border-neutral-800/80 px-2 py-1 text-neutral-300 hover:bg-neutral-800/60 hover:text-white"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
    </div>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 relative rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-amber-200">
      <div className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
      <p className="text-sm leading-relaxed">{children}</p>
    </div>
  );
}

function ActionButton({
  onClick,
  Icon,
  label,
  emphasis,
}: {
  onClick?: () => void;
  Icon: React.ElementType;
  label: string;
  emphasis?: boolean;
}) {
  const Comp = onClick ? "button" : ("div" as const);
  return (
    <Comp
      onClick={onClick}
      className={[
        "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium",
        emphasis
          ? "bg-emerald-500 text-neutral-900 hover:bg-emerald-400"
          : "border border-neutral-800/80 bg-neutral-950/40 text-neutral-200 hover:bg-neutral-800/60",
        "transition-colors",
      ].join(" ")}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Comp>
  );
}

function ActionLink({ href, Icon, label }: { href: string; Icon: React.ElementType; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-950/40 px-4 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-800/60 transition-colors"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}

function CrawlerAvatar() {
  return (
    <div className="relative h-12 w-12 shrink-0 rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden">
      <div className="absolute inset-0 animate-scan [mask-image:linear-gradient(180deg,transparent,black_30%,black_70%,transparent)] bg-gradient-to-b from-emerald-500/0 via-emerald-500/25 to-emerald-500/0" />
      <div className="absolute inset-0 grid place-items-center text-emerald-400">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 8h18M5 12h14M7 16h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function ScannerBar() {
  return (
    <div className="relative h-10 overflow-hidden rounded-b-2xl border-t border-neutral-800/80">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0,rgba(16,185,129,0.15)_50%,transparent_100%)] bg-[length:200%_100%] animate-shimmer" />
    </div>
  );
}

function StyleTags() {
  return (
    <style>{`
      /* Fade in utilities */
      @keyframes fadeInUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      .animate-fade-in-up { animation: fadeInUp .6s cubic-bezier(.2,.8,.2,1) both; }

      /* Shimmer bar */
      @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
      .animate-shimmer { animation: shimmer 2.2s linear infinite; }

      /* Avatar scan */
      @keyframes scan { 0% { transform: translateY(-100%);} 100% { transform: translateY(100%);} }
      .animate-scan { animation: scan 2.2s ease-in-out infinite; }

      /* Glitch effect */
      .glitch { position: relative; }
      .glitch::before, .glitch::after, .glitch .glitch-layer, .glitch .glitch-layer2 { content: attr(data-text); position: absolute; inset: 0; }
      .glitch::before { left: 1px; text-shadow: -1px 0 #00f7ff; clip-path: polygon(0 2%, 100% 2%, 100% 20%, 0 20%); animation: glitchTop 2s infinite linear alternate-reverse; opacity: .7; }
      .glitch::after { left: -1px; text-shadow: 1px 0 #ff00e6; clip-path: polygon(0 80%, 100% 80%, 100% 98%, 0 98%); animation: glitchBottom 2s infinite linear alternate-reverse; opacity: .7; }
      .glitch .glitch-layer { left: 2px; text-shadow: -2px 0 #00f7ff; mix-blend-mode: screen; opacity:.2; }
      .glitch .glitch-layer2 { left: -2px; text-shadow: 2px 0 #ff00e6; mix-blend-mode: screen; opacity:.2; }
      @keyframes glitchTop { 0% { clip-path: inset(0 0 85% 0);} 50% { clip-path: inset(0 0 60% 0);} 100% { clip-path: inset(0 0 75% 0);} }
      @keyframes glitchBottom { 0% { clip-path: inset(85% 0 0 0);} 50% { clip-path: inset(60% 0 0 0);} 100% { clip-path: inset(75% 0 0 0);} }
    `}</style>
  );
}
