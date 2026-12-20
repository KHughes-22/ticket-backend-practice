export const TICKET_STATUSES = ["open", "in_progress", "resolved"] as const;

export type TicketStatus = (typeof TICKET_STATUSES)[number];

export type TicketSummary = {
  id: string;
  customerName: string;
  status: TicketStatus;
  priority: "low" | "medium" | "high";
};

export type Ticket = TicketSummary & { description: string };