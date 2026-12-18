import { Ticket } from "./Ticket";
import { TicketState } from "./TicketState";

export class ClosedState implements TicketState {
    pay(ticket: Ticket): boolean {
        throw new Error(`Ticket ${ticket.ticketId} has already been paid and closed`);
    }

    exit(ticket: Ticket): boolean {
        throw new Error(`Ticket ${ticket.ticketId} has already exited.`);
    }
}