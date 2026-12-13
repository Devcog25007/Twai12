/** The trading mode shown in the app top bar. Pure so it can be unit-tested. */
export type Mode = "research" | "paper" | "live";

const PAPER_ROUTES = ["/app/paper", "/app/portfolio", "/app/risk"];

/**
 * Which mode the user is acting in:
 *  LIVE     — a broker session is active with live orders enabled on the server
 *  PAPER    — on a paper-trading screen, or the paper book holds positions/orders
 *  RESEARCH — everything else: data, strategies, backtests, research
 */
export function resolveMode(opts: { liveEnabled: boolean; pathname: string; paperExposure: boolean }): Mode {
  if (opts.liveEnabled) return "live";
  if (opts.paperExposure || PAPER_ROUTES.some((r) => opts.pathname === r || opts.pathname.startsWith(r + "/"))) return "paper";
  return "research";
}
