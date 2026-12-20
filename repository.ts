import type { DatabaseSync } from "node:sqlite";
import type { Ticket, TicketStatus, TicketSummary } from "./model";

export function getTickets(db: DatabaseSync): TicketSummary[]{
    const rows = db.prepare(`
        SELECT *
        FROM tickets
        ORDER BY id
        `).all();
    return rows as unknown as TicketSummary[];
}

export function getTicketsid(db: DatabaseSync, id: number): TicketSummary{
    const ticket = db.prepare(`
        SELECT *
        FROM tickets
        WHERE tickets.id = ?
        `).get(id) as Ticket;
    return ticket;
}

export function updateTicketStatus(db: DatabaseSync, id: number, newStatus: string): TicketSummary | undefined{
    const ticket = db.prepare(`
        UPDATE tickets
        SET status = ?
        WHERE tickets.id = ?
        RETURNING *
        `).get(newStatus, id) as Ticket | undefined
    return ticket;
}