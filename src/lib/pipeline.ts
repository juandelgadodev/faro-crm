import { STAGES, type CrmState, type Deal, type Stage } from "./types";

export function isOpen(deal: Deal): boolean {
  return deal.stage !== "won" && deal.stage !== "lost";
}

export function sum(deals: Deal[]): number {
  return deals.reduce((total, deal) => total + deal.value, 0);
}

export function byStage(deals: Deal[]): Record<Stage, Deal[]> {
  const groups = Object.fromEntries(STAGES.map((stage) => [stage, [] as Deal[]])) as Record<Stage, Deal[]>;
  for (const deal of deals) groups[deal.stage].push(deal);
  return groups;
}

/** Share of closed deals that were won, from 0 to 1. Zero when nothing is closed. */
export function winRate(deals: Deal[]): number {
  const closed = deals.filter((deal) => !isOpen(deal));
  if (closed.length === 0) return 0;
  return closed.filter((deal) => deal.stage === "won").length / closed.length;
}

export function metrics(state: CrmState) {
  return {
    openValue: sum(state.deals.filter(isOpen)),
    wonValue: sum(state.deals.filter((deal) => deal.stage === "won")),
    activeClients: state.clients.filter((client) => client.status === "active").length,
    pendingTasks: state.tasks.filter((task) => !task.done).length,
    winRate: winRate(state.deals),
  };
}
